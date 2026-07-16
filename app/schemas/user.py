from typing import Optional

from pydantic import BaseModel, Field, ConfigDict

class UserCreate(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    email: Optional[str] = Field(default=None, min_length=1)
    password_hash: Optional[str] = Field(default=None, min_length=1)

class UserUpdate(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    email: Optional[str] = Field(default=None, min_length=1)
    password_hash: Optional[str] = Field(default=None, min_length=1)

class UserResponse(BaseModel):
    id: int
    email: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
