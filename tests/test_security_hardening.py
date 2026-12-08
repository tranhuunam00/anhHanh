"""Unit tests for production security hardening helpers.

Covers happy path, edge/boundary input, internal branches and error handling for
every helper added during the pre-production security review.
"""
import pytest

from app.infrastructure.minio_service import resolve_safe_image_content_type


# ==============================================================================
# 1. resolve_safe_image_content_type (stored XSS guard for /api/feedback/images)
# ==============================================================================
class TestResolveSafeImageContentType:
    @pytest.mark.parametrize("stored", ["image/png", "image/jpeg", "image/gif", "image/webp"])
    def test_allowed_stored_type_is_kept(self, stored):
        assert resolve_safe_image_content_type(stored, "feedback_x.png") == stored

    def test_stored_type_is_normalised(self):
        assert resolve_safe_image_content_type("  IMAGE/PNG; charset=binary ", "a.png") == "image/png"

    @pytest.mark.parametrize("stored", ["text/html", "image/svg+xml", "application/javascript", "text/xml"])
    def test_dangerous_stored_type_falls_back_to_extension(self, stored):
        assert resolve_safe_image_content_type(stored, "feedback_abc.webp") == "image/webp"

    @pytest.mark.parametrize("name,expected", [
        ("x.JPG", "image/jpeg"), ("x.jpeg", "image/jpeg"), ("x.png", "image/png"),
        ("x.gif", "image/gif"), ("x.webp", "image/webp"),
    ])
    def test_missing_type_uses_extension_mapping(self, name, expected):
        assert resolve_safe_image_content_type(None, name) == expected

    @pytest.mark.parametrize("name", ["evil.html", "evil.svg", "noext", "", None])
    def test_unknown_extension_and_bad_type_is_octet_stream(self, name):
        result = resolve_safe_image_content_type("text/html", name)
        assert result == "application/octet-stream"
        assert isinstance(result, str)

    def test_empty_stored_type(self):
        assert resolve_safe_image_content_type("", "a.gif") == "image/gif"


# ==============================================================================
# 2. resolve_jwt_secret (fail closed on missing/weak secret outside dev/test)
# ==============================================================================
from app.application.auth_service import (
    resolve_jwt_secret,
    is_google_email_verified,
    MIN_JWT_SECRET_LENGTH,
    PRIVILEGED_EMAILS,
)

STRONG_SECRET = "x" * MIN_JWT_SECRET_LENGTH


class TestResolveJwtSecret:
    def test_strong_secret_is_returned_in_any_env(self):
        for env in ("production", "development", None, ""):
            assert resolve_jwt_secret(STRONG_SECRET, env) == STRONG_SECRET

    def test_strong_secret_is_stripped(self):
        assert resolve_jwt_secret(f"  {STRONG_SECRET}  ", "production") == STRONG_SECRET

    @pytest.mark.parametrize("env", ["production", "staging", "", None, "PRODUCTION"])
    @pytest.mark.parametrize("secret", [None, "", "   ", "short", "your_secure_256bit_jwt_secret_key_here"])
    def test_missing_or_weak_secret_fails_closed(self, secret, env):
        with pytest.raises(RuntimeError):
            resolve_jwt_secret(secret, env)

    @pytest.mark.parametrize("env", ["development", "test", " Development "])
    def test_dev_and_test_env_fall_back(self, env):
        result = resolve_jwt_secret(None, env)
        assert isinstance(result, str) and result

    def test_dev_env_keeps_provided_short_secret(self):
        assert resolve_jwt_secret("short", "development") == "short"

    def test_boundary_length(self):
        assert resolve_jwt_secret("y" * MIN_JWT_SECRET_LENGTH, "production")
        with pytest.raises(RuntimeError):
            resolve_jwt_secret("y" * (MIN_JWT_SECRET_LENGTH - 1), "production")


# ==============================================================================
# 3. is_google_email_verified
# ==============================================================================
class TestIsGoogleEmailVerified:
    @pytest.mark.parametrize("value,expected", [
        (True, True), (False, False), ("true", True), ("TRUE ", True),
        ("false", False), ("", False), (None, False), (1, False),
    ])
    def test_values(self, value, expected):
        assert is_google_email_verified({"email_verified": value}) is expected

    def test_missing_claim_and_bad_input(self):
        assert is_google_email_verified({}) is False
        assert is_google_email_verified(None) is False
        assert is_google_email_verified("not-a-dict") is False


# ==============================================================================
# 4. AI permission uses full email + privileged registration guard
# ==============================================================================
from app.infrastructure.database.models import User, AI_ALLOWED_EMAILS


class TestAiPermissionFullEmail:
    @pytest.mark.parametrize("email", sorted(AI_ALLOWED_EMAILS))
    def test_allowlisted_full_email_is_allowed(self, email):
        assert User(email=email).can_use_ai_import is True
        assert User(email=f"  {email.upper()} ").can_use_ai_writing is True

    @pytest.mark.parametrize("email", [
        "itdaogroup@attacker.com", "tranhuunam23022000@evil.io",
        "vuthiquynhtrangbl6d@gmail.co", "student@gmail.com", "", None,
    ])
    def test_other_emails_are_denied(self, email):
        assert User(email=email).can_use_ai_import is False

    def test_privileged_set_covers_admins_and_ai_accounts(self):
        assert "itdaogroup@gmail.com" in PRIVILEGED_EMAILS
        assert "vuthiquynhtrang@gmail.com" in PRIVILEGED_EMAILS


from fastapi.testclient import TestClient
from server import app

client = TestClient(app)


class TestRegistrationPrivilegeGuard:
    @pytest.mark.parametrize("email", ["itdaogroup@gmail.com", "TRANHUUNAM23022000@gmail.com"])
    def test_password_register_of_privileged_email_is_rejected(self, email):
        res = client.post("/api/auth/register", json={"email": email, "password": "Password123!", "name": "x"})
        assert res.status_code == 400
        assert "Google" in res.json()["detail"]

    def test_normal_register_is_always_user_role(self):
        import uuid
        email = f"learner_{uuid.uuid4().hex[:10]}@example.com"
        res = client.post("/api/auth/register", json={"email": email, "password": "Password123!", "name": "L"})
        assert res.status_code == 200
        assert res.json()["user"]["role"] == "USER"
        assert res.json()["user"]["can_use_ai_import"] is False


class TestGoogleLinkClearsSquatterPassword:
    @pytest.mark.asyncio
    async def test_linking_google_drops_preexisting_password(self, monkeypatch):
        import uuid
        from sqlalchemy import select
        from app.application import auth_service
        from app.infrastructure.database.connection import async_session_factory

        email = f"victim_{uuid.uuid4().hex[:10]}@example.com"
        res = client.post("/api/auth/register", json={"email": email, "password": "Squatter123!", "name": "s"})
        assert res.status_code == 200

        async def fake_verify(_credential):
            return {"sub": f"g-{uuid.uuid4().hex}", "email": email, "email_verified": True, "name": "Victim"}

        monkeypatch.setattr(auth_service, "verify_google_credential", fake_verify)
        async with async_session_factory() as db:
            user = await auth_service.authenticate_google_user(db, "fake-token")
            assert user.google_id
            assert user.password_hash is None

        login = client.post("/api/auth/login", json={"email": email, "password": "Squatter123!"})
        assert login.status_code == 401

    @pytest.mark.asyncio
    async def test_unverified_google_email_is_rejected(self, monkeypatch):
        from fastapi import HTTPException
        from app.application import auth_service
        from app.infrastructure.database.connection import async_session_factory

        async def fake_verify(_credential):
            return {"sub": "g-unverified", "email": "someone@example.com", "email_verified": False}

        monkeypatch.setattr(auth_service, "verify_google_credential", fake_verify)
        async with async_session_factory() as db:
            with pytest.raises(HTTPException) as exc:
                await auth_service.authenticate_google_user(db, "fake-token")
        assert exc.value.status_code == 401


# ==============================================================================
# 5. Study Buddy privacy helpers
# ==============================================================================
import math
from app.application.study_buddy_service import (
    coarsen_coordinate,
    bucket_distance_km,
    escape_like_pattern,
)


class TestCoarsenCoordinate:
    def test_rounds_to_grid(self):
        assert coarsen_coordinate(21.028511) == 21.03
        assert coarsen_coordinate(-105.854249) == -105.85
        assert coarsen_coordinate("21.0285") == 21.03

    def test_custom_and_negative_decimals(self):
        assert coarsen_coordinate(21.0285, 1) == 21.0
        assert coarsen_coordinate(21.6, -3) == 22.0

    @pytest.mark.parametrize("bad", [None, "abc", float("nan"), float("inf"), object()])
    def test_invalid_input_returns_none(self, bad):
        assert coarsen_coordinate(bad) is None

    def test_boundaries(self):
        assert coarsen_coordinate(90.0) == 90.0
        assert coarsen_coordinate(-180.0) == -180.0


class TestBucketDistance:
    @pytest.mark.parametrize("dist,km,label", [
        (0.0, 1.0, "Dưới 1 km"), (0.85, 1.0, "Dưới 1 km"),
        (1.0, 1.0, "Khoảng 1 km"), (1.01, 2.0, "Khoảng 2 km"), (9.99, 10.0, "Khoảng 10 km"),
        (10.0, 10.0, "Khoảng 10 km"), (12.3, 15.0, "Khoảng 15 km"), (49.9, 50.0, "Khoảng 50 km"),
        (50.0, 50.0, "Khoảng 50 km"), (123.4, 130.0, "Khoảng 130 km"),
    ])
    def test_buckets(self, dist, km, label):
        result = bucket_distance_km(dist)
        assert result == {"distance_km": km, "distance_label": label}
        assert isinstance(result["distance_km"], float)

    @pytest.mark.parametrize("bad", [None, -1.0, float("nan")])
    def test_invalid_distance(self, bad):
        assert bucket_distance_km(bad) == {"distance_km": None, "distance_label": "Không xác định"}

    def test_bucket_hides_small_moves(self):
        # Two victims 300 m apart are indistinguishable once bucketed
        assert bucket_distance_km(3.1) == bucket_distance_km(3.4)


class TestEscapeLikePattern:
    def test_escapes_wildcards_and_escape_char(self):
        assert escape_like_pattern("%%") == "\\%\\%"
        assert escape_like_pattern("a_b") == "a\\_b"
        assert escape_like_pattern("x\\y") == "x\\\\y"

    def test_plain_text_unchanged(self):
        assert escape_like_pattern("Nam Tran") == "Nam Tran"

    @pytest.mark.parametrize("empty", [None, ""])
    def test_empty(self, empty):
        assert escape_like_pattern(empty) == ""


class TestBuddySearchAndNearbyPrivacy:
    def _register(self, name, email=None):
        import uuid
        email = email or f"buddy_{uuid.uuid4().hex[:10]}@example.com"
        res = client.post("/api/auth/register", json={"email": email, "password": "Password123!", "name": name})
        assert res.status_code == 200
        return email, res.json()["access_token"], res.json()["user"]["id"]

    def test_wildcard_search_does_not_dump_users(self):
        _, token, _ = self._register("Searcher")
        self._register("Someone Else")
        res = client.get("/api/buddy/search", params={"q": "%%"}, headers={"Authorization": f"Bearer {token}"})
        assert res.status_code == 200
        body = res.json()
        items = body.get("results", body.get("buddies", []))
        assert items == []

    def test_search_never_leaks_other_emails_but_echoes_exact_match(self):
        import uuid
        _, token, _ = self._register("Searcher Two")
        unique = f"Zyx{uuid.uuid4().hex[:6]}"
        target_email, _, _ = self._register(unique)
        headers = {"Authorization": f"Bearer {token}"}

        by_name = client.get("/api/buddy/search", params={"q": unique}, headers=headers).json()
        items = by_name.get("results", by_name.get("buddies", []))
        assert items and all(it["email"] is None for it in items)

        prefix = client.get("/api/buddy/search", params={"q": target_email[:8]}, headers=headers).json()
        prefix_items = prefix.get("results", prefix.get("buddies", []))
        assert all(it.get("email") != target_email for it in prefix_items)

        exact = client.get("/api/buddy/search", params={"q": target_email.upper()}, headers=headers).json()
        exact_items = exact.get("results", exact.get("buddies", []))
        assert any(it["email"] == target_email for it in exact_items)

    def test_nearby_returns_only_bucketed_distance(self):
        _, victim_token, victim_id = self._register("Victim")
        client.get("/api/buddy/nearby", params={"lat": 21.028511, "lon": 105.854249, "radius_km": 50},
                   headers={"Authorization": f"Bearer {victim_token}"})
        _, token, _ = self._register("Watcher")
        res = client.get("/api/buddy/nearby", params={"lat": 21.0301, "lon": 105.8601, "radius_km": 50},
                         headers={"Authorization": f"Bearer {token}"})
        assert res.status_code == 200
        match = [b for b in res.json()["buddies"] if b["id"] == victim_id]
        assert match, "victim should be visible as a nearby buddy"
        assert match[0]["distance_km"] in (1.0, 2.0)
        assert match[0]["distance_label"] in ("Dưới 1 km", "Khoảng 1 km", "Khoảng 2 km")
        assert "latitude" not in match[0] and "longitude" not in match[0]
