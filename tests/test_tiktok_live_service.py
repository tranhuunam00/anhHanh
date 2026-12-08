"""Unit tests for TikTok LIVE Interactive Classroom Service."""
import pytest
from app.application.tiktok_live_service import (
    normalize_answer_input,
    TikTokLiveSession,
    DEFAULT_LIVE_QUESTIONS
)


class TestTikTokLiveAnswerNormalization:
    """Tests for normalizing answer input from TikTok chat comments."""

    def test_single_letter_happy_path(self):
        assert normalize_answer_input("A") == "A"
        assert normalize_answer_input("b") == "B"
        assert normalize_answer_input("C") == "C"
        assert normalize_answer_input("d") == "D"

    def test_answers_with_dots_or_brackets(self):
        assert normalize_answer_input("A.") == "A"
        assert normalize_answer_input("B)") == "B"
        assert normalize_answer_input("C. Careless") == "C"

    def test_answers_with_words(self):
        assert normalize_answer_input("dap an B") == "B"
        assert normalize_answer_input("Chon C") == "C"

    def test_empty_or_whitespace_input(self):
        assert normalize_answer_input("") == ""
        assert normalize_answer_input("   ") == ""
        assert normalize_answer_input(None) == ""


class TestTikTokLiveSessionRounds:
    """Tests for session questions and round lifecycle."""

    def test_session_initial_state(self):
        session = TikTokLiveSession(room_id="test_room")
        assert session.status == "disconnected"
        assert session.current_question_index == 0
        assert session.is_round_active is False
        assert len(session.questions) == len(DEFAULT_LIVE_QUESTIONS)
        assert session.get_current_question() is not None

    def test_start_and_end_round(self):
        session = TikTokLiveSession(room_id="test_room")
        start_evt = session.start_round()
        assert session.is_round_active is True
        assert start_evt["type"] == "ROUND_START"
        assert start_evt["question_index"] == 0

        # Simulate answers
        session.process_comment("user1", "Nam", "B")
        session.process_comment("user2", "Lan", "A")

        end_evt = session.end_round()
        assert session.is_round_active is False
        assert end_evt["type"] == "ROUND_END"
        assert end_evt["vote_counts"]["B"] == 1
        assert end_evt["vote_counts"]["A"] == 1

    def test_next_question_advances(self):
        session = TikTokLiveSession(room_id="test_room")
        assert session.current_question_index == 0
        session.next_question()
        assert session.current_question_index == 1
        assert session.is_round_active is True

    def test_prev_question_goes_back(self):
        session = TikTokLiveSession(room_id="test_room")
        session.next_question()
        assert session.current_question_index == 1
        session.prev_question()
        assert session.current_question_index == 0
        assert session.is_round_active is True
        # Wrap around to end
        session.prev_question()
        assert session.current_question_index == len(session.questions) - 1


class TestTikTokLiveScoringAndLeaderboard:
    """Tests for scoring rules, rankings, and gift boosts."""

    def test_first_place_gets_100_points(self):
        session = TikTokLiveSession(room_id="test_room")
        session.start_round()
        target_ans = session.get_current_question()["answer"]  # e.g. "B"

        res1 = session.process_comment("u1", "First Winner", target_ans)
        assert res1["is_correct"] is True
        assert res1["points"] == 100

        res2 = session.process_comment("u2", "Second Winner", target_ans)
        assert res2["is_correct"] is True
        assert res2["points"] == 80

        # Wrong answer gives 0
        wrong_ans = "A" if target_ans != "A" else "C"
        res3 = session.process_comment("u3", "Wrong Answerer", wrong_ans)
        assert res3["is_correct"] is False
        assert res3["points"] == 0

    def test_leaderboard_sorted_descending(self):
        session = TikTokLiveSession(room_id="test_room")
        session.start_round()
        target_ans = session.get_current_question()["answer"]

        session.process_comment("u1", "Player One", target_ans)  # 100
        session.process_comment("u2", "Player Two", target_ans)  # 80

        leaderboard = session.get_leaderboard_sorted(10)
        assert len(leaderboard) == 2
        assert leaderboard[0]["user_id"] == "u1"
        assert leaderboard[0]["score"] == 100
        assert leaderboard[1]["user_id"] == "u2"
        assert leaderboard[1]["score"] == 80

    def test_likes_and_gifts(self):
        session = TikTokLiveSession(room_id="test_room")
        session.process_like("u1", "Fan", 15)
        assert session.total_likes == 15

        session.process_gift("u1", "Supporter", "Rose", diamond_count=2)
        assert session.total_gifts == 2
        # Diamond count 2 * 50 = 100 bonus points
        assert session.leaderboard["u1"]["score"] == 100


class TestTikTokLiveApiEndpoints:
    """Integration tests for FastAPI endpoints under /api/tiktok-live."""

    @pytest.fixture(autouse=True)
    def setup_client(self):
        from types import SimpleNamespace
        from starlette.testclient import TestClient
        from server import app
        from app.application.auth_service import require_admin
        # Control endpoints are admin-only; simulate an authenticated admin operator here.
        app.dependency_overrides[require_admin] = lambda: SimpleNamespace(id="admin-test", role="ADMIN")
        self.client = TestClient(app)
        yield
        app.dependency_overrides.pop(require_admin, None)

    def test_get_snapshot_success(self):
        res = self.client.get("/api/tiktok-live/snapshot")
        assert res.status_code == 200
        data = res.json()
        assert data["type"] == "SNAPSHOT"
        assert "current_question" in data
        assert "leaderboard" in data
        assert "vote_counts" in data

    def test_start_and_end_round_endpoints(self):
        res_start = self.client.post("/api/tiktok-live/start-round")
        assert res_start.status_code == 200
        assert res_start.json()["status"] == "started"

        res_end = self.client.post("/api/tiktok-live/end-round")
        assert res_end.status_code == 200
        assert res_end.json()["status"] == "ended"

    def test_next_question_endpoint(self):
        res = self.client.post("/api/tiktok-live/next-question")
        assert res.status_code == 200
        assert res.json()["status"] == "next"

    def test_simulate_comment_and_gift(self):
        res_comment = self.client.post("/api/tiktok-live/simulate", json={
            "event_type": "comment",
            "comment": "A",
            "nickname": "Test Học Viên"
        })
        assert res_comment.status_code == 200
        assert res_comment.json()["status"] == "ok"

        res_gift = self.client.post("/api/tiktok-live/simulate", json={
            "event_type": "gift",
            "gift_name": "Trái Tim",
            "diamond_count": 5
        })
        assert res_gift.status_code == 200
        assert res_gift.json()["status"] == "ok"

    def test_simulate_invalid_type_raises_400(self):
        res = self.client.post("/api/tiktok-live/simulate", json={
            "event_type": "invalid_event"
        })
        assert res.status_code == 400

    def test_connect_empty_unique_id_raises_400(self):
        res = self.client.post("/api/tiktok-live/connect", json={
            "unique_id": ""
        })
        assert res.status_code == 400

    def test_disconnect_success(self):
        res = self.client.post("/api/tiktok-live/disconnect")
        assert res.status_code == 200
        assert res.json()["status"] == "disconnected"

    def test_websocket_receives_snapshot(self):
        with self.client.websocket_connect("/api/tiktok-live/ws") as ws:
            data = ws.receive_json()
            assert data["type"] == "SNAPSHOT"
            assert "current_question" in data

    def test_get_topics_api(self):
        res = self.client.get("/api/tiktok-live/topics")
        assert res.status_code == 200
        data = res.json()
        assert "topics" in data
        assert len(data["topics"]) >= 5
        topic_ids = [t["id"] for t in data["topics"]]
        assert "ielts_vocab" in topic_ids
        assert "destination_b2" in topic_ids

    def test_set_topic_api(self):
        res = self.client.post("/api/tiktok-live/set-topic", json={
            "topic_id": "destination_b2"
        })
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "success"
        assert data["event"]["current_topic"] == "destination_b2"
        assert data["event"]["current_question"]["topic"] == "destination_b2"


class TestTikTokLiveQuestionBank:
    """Test filtering and retrieval from the diverse question bank."""

    def test_get_all_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("all")
        assert len(questions) >= 20

    def test_get_ielts_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("ielts_vocab")
        assert len(questions) >= 4
        for q in questions:
            assert q["topic"] == "ielts_vocab"

    def test_get_phrasal_verbs_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("phrasal_verbs")
        assert len(questions) >= 4
        for q in questions:
            assert q["topic"] == "phrasal_verbs"

    def test_get_vtv_news_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("vtv_news")
        assert len(questions) >= 5
        for q in questions:
            assert q["topic"] == "vtv_news"

    def test_get_climate_eco_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("climate_eco")
        assert len(questions) >= 5
        for q in questions:
            assert q["topic"] == "climate_eco"

    def test_get_tech_cyber_questions(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("tech_cyber")
        assert len(questions) >= 5
        for q in questions:
            assert q["topic"] == "tech_cyber"

    def test_fallback_on_unknown_topic(self):
        from app.application.tiktok_live_question_bank import get_questions_by_topic
        questions = get_questions_by_topic("unknown_random_topic")
        assert len(questions) >= 30


class TestTikTokLiveTimerConfiguration:
    """Test setting custom timer durations for questions."""

    def test_set_timer_duration_normal(self):
        session = TikTokLiveSession(room_id="timer_test")
        evt = session.set_timer_duration(15)
        assert session.custom_timer_seconds == 15
        assert evt["type"] == "TIMER_SETTING_CHANGE"
        assert evt["custom_timer_seconds"] == 15

    def test_set_timer_clamps_boundaries(self):
        session = TikTokLiveSession(room_id="timer_test")
        # Below minimum 5s
        session.set_timer_duration(2)
        assert session.custom_timer_seconds == 5
        # Above maximum 120s
        session.set_timer_duration(300)
        assert session.custom_timer_seconds == 120

    def test_start_round_uses_custom_timer(self):
        session = TikTokLiveSession(room_id="timer_test")
        session.set_timer_duration(45)
        evt = session.start_round()
        assert evt["timer_seconds"] == 45

    def test_set_timer_api(self):
        from starlette.testclient import TestClient
        from types import SimpleNamespace
        from server import app
        from app.application.auth_service import require_admin
        app.dependency_overrides[require_admin] = lambda: SimpleNamespace(id="admin-test", role="ADMIN")
        try:
            client = TestClient(app)
            res = client.post("/api/tiktok-live/set-timer", json={"timer_seconds": 30})
        finally:
            app.dependency_overrides.pop(require_admin, None)
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "success"
        assert data["event"]["custom_timer_seconds"] == 30


class TestTikTokLiveApiAuthorization:
    """Control endpoints must reject anonymous and non-admin callers; read endpoints stay public."""

    @pytest.fixture(autouse=True)
    def setup_client(self):
        from starlette.testclient import TestClient
        from server import app
        self.app = app
        self.client = TestClient(app)

    @pytest.mark.parametrize("path,body", [
        ("/api/tiktok-live/connect", {"unique_id": "someone"}),
        ("/api/tiktok-live/disconnect", None),
        ("/api/tiktok-live/start-round", None),
        ("/api/tiktok-live/end-round", None),
        ("/api/tiktok-live/next-question", None),
        ("/api/tiktok-live/prev-question", None),
        ("/api/tiktok-live/set-topic", {"topic_id": "all"}),
        ("/api/tiktok-live/set-timer", {"timer_seconds": 20}),
        ("/api/tiktok-live/simulate", {"event_type": "gift", "diamond_count": 999}),
    ])
    def test_anonymous_control_is_rejected(self, path, body):
        res = self.client.post(path, json=body) if body is not None else self.client.post(path)
        assert res.status_code == 401

    def test_non_admin_control_is_forbidden(self):
        from types import SimpleNamespace
        from app.application.auth_service import get_current_user
        self.app.dependency_overrides[get_current_user] = lambda: SimpleNamespace(id="u1", role="USER")
        try:
            res = self.client.post("/api/tiktok-live/start-round")
            assert res.status_code == 403
        finally:
            self.app.dependency_overrides.pop(get_current_user, None)

    def test_public_read_endpoints_need_no_auth(self):
        assert self.client.get("/api/tiktok-live/snapshot").status_code == 200
        assert self.client.get("/api/tiktok-live/topics").status_code == 200

    def test_websocket_ignores_control_commands(self):
        from app.application.tiktok_live_service import active_live_session
        before = (active_live_session.current_question_index, dict(active_live_session.leaderboard))
        with self.client.websocket_connect("/api/tiktok-live/ws") as ws:
            assert ws.receive_json()["type"] == "SNAPSHOT"
            ws.send_json({"action": "NEXT_QUESTION"})
            ws.send_json({"action": "SIMULATE_COMMENT", "user_id": "x", "comment": "A"})
        after = (active_live_session.current_question_index, dict(active_live_session.leaderboard))
        assert before == after

