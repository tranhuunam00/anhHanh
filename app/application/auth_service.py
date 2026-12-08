import os
import logging
from datetime import datetime, timedelta, timezone
from typing import Optional
from dotenv import load_dotenv
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status, Header, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

from app.infrastructure.database.connection import get_db
from app.infrastructure.database.models import User, UserStreak
from app.infrastructure.database.seed import hash_password, verify_password

load_dotenv()
logger = logging.getLogger(__name__)

ADMIN_EMAIL_ADDRESS = os.getenv('ADMIN_EMAIL_ADDRESS', 'itdaogroup@gmail.com').strip().lower()
ADMIN_EMAILS = {
    ADMIN_EMAIL_ADDRESS,
    'itdaogroup@gmail.com',
    'tranhuunam23022000@gmail.com',
    'vuthiquynhtrangbl6d@gmail.com'
}
# Privileged accounts (ADMIN role / AI features) may only be claimed through a verified
# identity (Google sign-in) — never by typing the address into the password register form.
PRIVILEGED_EMAILS = ADMIN_EMAILS | {'vuthiquynhtrang@gmail.com'}

_DEV_JWT_FALLBACK_SECRET = 'dev_secret_key_daily_dictation_insecure_fallback_2026'
_PLACEHOLDER_JWT_SECRETS = {'your_secure_256bit_jwt_secret_key_here', 'changeme', 'secret'}
MIN_JWT_SECRET_LENGTH = 32


def resolve_jwt_secret(secret: Optional[str], node_env: Optional[str]) -> str:
    """Return the JWT signing secret, failing closed outside explicit development/test environments.

    A missing, placeholder or short secret is only tolerated when NODE_ENV is explicitly
    'development' or 'test'; any other value (including unset) raises RuntimeError so a
    misconfigured production deploy can never sign tokens with a public fallback key.
    """
    env = (node_env or '').strip().lower()
    value = (secret or '').strip()
    is_weak = (not value) or value in _PLACEHOLDER_JWT_SECRETS or len(value) < MIN_JWT_SECRET_LENGTH
    if not is_weak:
        return value
    if env in ('development', 'test'):
        logger.warning("JWT_SECRET missing or weak. Using insecure dev fallback secret (development/test only).")
        return value or _DEV_JWT_FALLBACK_SECRET
    raise RuntimeError(
        "CRITICAL SECURITY ERROR: JWT_SECRET must be set to a strong random value "
        f"(>= {MIN_JWT_SECRET_LENGTH} chars). Set NODE_ENV=development to use the dev fallback locally."
    )


JWT_SECRET = resolve_jwt_secret(os.getenv('JWT_SECRET'), os.getenv('NODE_ENV'))

JWT_ALGORITHM = 'HS256'
# Mặc định thời hạn token lưu trữ là 30 ngày (720 giờ = 1 tháng)
JWT_EXPIRATION_DAYS = int(os.getenv('JWT_EXPIRATION_DAYS', '30'))
JWT_EXPIRATION_HOURS = int(os.getenv('JWT_EXPIRATION_HOURS', str(JWT_EXPIRATION_DAYS * 24)))


def get_google_client_id() -> str:
    return os.getenv('GOOGLE_CLIENT_ID', '1010771231278-42hd59gesjf8ts5ta7nra9qrfkmobgrt.apps.googleusercontent.com').strip()


GOOGLE_CLIENT_ID = get_google_client_id()

security_bearer = HTTPBearer(auto_error=False)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None, remember_me: bool = True) -> str:
    to_encode = data.copy()
    now = datetime.now(timezone.utc)
    if expires_delta:
        expire = now + expires_delta
    elif remember_me:
        expire = now + timedelta(hours=JWT_EXPIRATION_HOURS)
    else:
        expire = now + timedelta(hours=24)
    to_encode.update({'exp': expire, 'iat': now, 'remember_me': remember_me})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)


def decode_access_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except JWTError:
        return None


async def verify_google_credential(credential: str) -> dict:
    try:
        request = google_requests.Request()
        active_client_id = get_google_client_id() or GOOGLE_CLIENT_ID
        id_info = id_token.verify_oauth2_token(credential, request, active_client_id)
        return id_info
    except Exception as e:
        logger.warning(f'Google token verification failed: {e}')
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid Google authentication token'
        )


async def register_user_account(
    db: AsyncSession,
    email: str,
    password: str,
    name: str,
    honeypot: Optional[str] = None
) -> User:
    if honeypot and honeypot.strip():
        logger.warning(f'Bot detected via Honeypot trap on email {email}. Request dropped.')
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Registration rejected')

    cleaned_email = email.strip().lower()
    if len(password) < 6:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Mật khẩu phải có ít nhất 6 ký tự')

    if cleaned_email in PRIVILEGED_EMAILS:
        # Email ownership is not verified on password sign-up, so reserved addresses must use Google.
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail='Email này chỉ được đăng nhập bằng Google.'
        )

    result = await db.execute(select(User).where(User.email == cleaned_email))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Email này đã được đăng ký')

    new_user = User(
        email=cleaned_email,
        password_hash=hash_password(password),
        name=name.strip() or cleaned_email.split('@')[0],
        role='USER'
    )
    db.add(new_user)
    await db.flush()

    streak = UserStreak(user_id=new_user.id, current_streak=0, longest_streak=0, words_today=0)
    db.add(streak)
    await db.commit()
    await db.refresh(new_user)
    return new_user


async def authenticate_user_email(db: AsyncSession, email: str, password: str) -> User:
    cleaned_email = email.strip().lower()
    result = await db.execute(select(User).where(User.email == cleaned_email))
    user = result.scalar_one_or_none()

    if not user or not user.password_hash:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Email hoặc mật khẩu không chính xác')

    if not verify_password(password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Email hoặc mật khẩu không chính xác')

    return user


def is_google_email_verified(id_info: dict) -> bool:
    """Return True only when the Google ID token explicitly marks the email as verified."""
    if not isinstance(id_info, dict):
        return False
    value = id_info.get('email_verified')
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.strip().lower() == 'true'
    return False


async def authenticate_google_user(db: AsyncSession, credential: str) -> User:
    id_info = await verify_google_credential(credential)
    google_id = id_info.get('sub')
    email = id_info.get('email', '').strip().lower()
    name = id_info.get('name', '') or email.split('@')[0]
    picture = id_info.get('picture')

    if not email or not google_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Invalid Google token payload')
    if not is_google_email_verified(id_info):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Email Google chưa được xác minh')

    result = await db.execute(select(User).where((User.google_id == google_id) | (User.email == email)))
    user = result.scalar_one_or_none()

    if user:
        if not user.google_id:
            user.google_id = google_id
            # Anti pre-account-takeover: anyone could have registered this email with a password
            # before its real owner signed in with Google. Google has now proven ownership, so
            # drop the unverified password so a squatter can no longer log in.
            user.password_hash = None
        if picture and not user.avatar_url:
            user.avatar_url = picture
        if email in ADMIN_EMAILS and user.role != 'ADMIN':
            user.role = 'ADMIN'
        await db.commit()
        await db.refresh(user)
        return user

    role = 'ADMIN' if email in ADMIN_EMAILS else 'USER'
    user = User(
        email=email,
        google_id=google_id,
        name=name,
        role=role,
        avatar_url=picture
    )
    db.add(user)
    await db.flush()

    streak = UserStreak(user_id=user.id, current_streak=0, longest_streak=0, words_today=0)
    db.add(streak)
    await db.commit()
    await db.refresh(user)
    return user


async def get_current_user_optional(
    auth: Optional[HTTPAuthorizationCredentials] = Depends(security_bearer),
    db: AsyncSession = Depends(get_db)
) -> Optional[User]:
    if not auth or not auth.credentials:
        return None

    payload = decode_access_token(auth.credentials)
    if not payload or 'sub' not in payload:
        return None

    user_id = payload['sub']
    result = await db.execute(select(User).where(User.id == user_id))
    return result.scalar_one_or_none()


async def get_current_user(
    current_user: Optional[User] = Depends(get_current_user_optional)
) -> User:
    if not current_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Vui lòng đăng nhập để thực hiện chức năng này',
            headers={'WWW-Authenticate': 'Bearer'}
        )
    return current_user


async def require_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != 'ADMIN':
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Quyền truy cập bị từ chối: Chỉ dành cho Quản trị viên'
        )
    return current_user


def is_ai_import_allowed(user: User) -> bool:
    """Helper to check if user has permission for AI vocabulary extraction."""
    return bool(user and user.can_use_ai_import)


async def require_ai_import_permission(current_user: User = Depends(get_current_user)) -> User:
    """Enforce strict access control for AI vocabulary extraction: Only tranhuunam23022000 & vuthiquynhtrangbl6d."""
    if not is_ai_import_allowed(current_user):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Quyền truy cập bị từ chối: Tính năng AI Trích xuất từ vựng chỉ dành riêng cho tài khoản được cấp phép (tranhuunam23022000 & vuthiquynhtrangbl6d) nhằm bảo vệ chi phí API.'
        )
    return current_user


def is_ai_writing_allowed(user: User) -> bool:
    """Helper to check if user has permission for AI Writing evaluation & coaching."""
    return bool(user and user.can_use_ai_writing)


async def require_ai_writing_permission(current_user: User = Depends(get_current_user)) -> User:
    """Enforce strict access control for AI Writing: Strictly restricted to 3 designated accounts (itdaogroup, tranhuunam23022000, vuthiquynhtrangbl6d)."""
    if not is_ai_writing_allowed(current_user):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail='Quyền truy cập bị từ chối: Tính năng AI Chấm điểm & Sửa bài Writing chỉ dành riêng cho 3 tài khoản được cấp phép (itdaogroup, tranhuunam23022000, vuthiquynhtrangbl6d) nhằm bảo vệ chi phí API.'
        )
    return current_user



