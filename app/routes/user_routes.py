from typing import Any
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel, Field, EmailStr
from sqlalchemy.orm import Session

from app.database import get_db
from app.utils.auth import get_current_user, oauth2_scheme
from app.models.users import User
from app.schemas.auth import RegisterRequest, LoginRequest, Token

# ---------------------------------------------------------------------------
# Router definition
# ---------------------------------------------------------------------------
user_router = APIRouter()

@user_router.get("/users/me")
def get_current_user_endpoint(
    current_user: Any = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return details of the authenticated user.

    The `get_current_user` dependency already loads the user from the DB, but we
    keep the DB session argument to satisfy the project rule that all handlers
    depend on `get_db`.
    """
    if not current_user:
        raise HTTPException(status_code=404, detail="Not found")
    return {
        "id": current_user.id,
        "email": current_user.email,
        "display_name": getattr(current_user, "display_name", None),
        "role": getattr(current_user, "role", None),
    }
