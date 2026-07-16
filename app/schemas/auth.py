from typing import Optional

from pydantic import BaseModel, Field, ConfigDict


class RegisterRequest(BaseModel):
    email: str = Field(min_length=1)
    password: str = Field(min_length=1)
    display_name: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)


class LoginRequest(BaseModel):
    email: str = Field(min_length=1)
    password: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str = Field(min_length=1)
    token_type: str = Field(min_length=1)
    user_id: int
    email: str = Field(min_length=1)
    display_name: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)


class AuthCreate(BaseModel):
    email: str = Field(min_length=1)
    password: str = Field(min_length=1)
    display_name: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)


class AuthUpdate(BaseModel):
    email: Optional[str] = None
    password: Optional[str] = None
    display_name: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class AuthResponse(BaseModel):
    id: int
    email: str = Field(min_length=1)
    display_name: str = Field(min_length=1)

    model_config = ConfigDict(from_attributes=True)
