from typing import Optional

from pydantic import BaseModel, ConfigDict, Field
from pydantic.config import ConfigDict


class SeedCreate(BaseModel):
    model_config = {"from_attributes": True}
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)


class SeedUpdate(BaseModel):
    model_config = {"from_attributes": True}
    title: Optional[str] = Field(default=None, min_length=1)
    description: Optional[str] = Field(default=None, min_length=1)


class SeedResponse(BaseModel):
    id: int
    title: Optional[str] = None
    description: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
