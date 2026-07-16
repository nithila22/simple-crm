from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, ConfigDict

class ContactCreate(BaseModel):
    model_config = {"from_attributes": True}
    name: Optional[str] = Field(default=None, min_length=1)
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    status: Optional[str] = Field(default=None, min_length=1)

class ContactUpdate(BaseModel):
    model_config = {"from_attributes": True}
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    status: Optional[str] = None

class ContactResponse(BaseModel):
    id: int
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    status: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

# Auth related schemas