from fastapi import APIRouter, Depends, HTTPException, Query, Path, status
from sqlalchemy.orm import Session
from typing import List, Optional, Any
from pydantic import BaseModel, Field, ConfigDict

from app.database import get_db
from app.utils.auth import get_current_user, oauth2_scheme
from app.models.pipeline import Pipeline

pipeline_router = APIRouter()

# ---------- Pydantic response / request models ----------

class PipelineRead(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    status: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class PipelineCreate(BaseModel):
    name: str = Field(min_length=1)
    description: Optional[str] = None
    status: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class PipelineUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1)
    description: Optional[str] = None
    status: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

# ---------- Endpoints ----------

@pipeline_router.get("/pipelines", response_model=List[PipelineRead])
def get_pipelines(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    q: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    query = db.query(Pipeline).filter(Pipeline.user_id == current_user.id)
    if q:
        like_q = f"%{q}%"
        query = query.filter(Pipeline.name.ilike(like_q))
    pipelines = query.offset(offset).limit(limit).all()
    return pipelines

@pipeline_router.get("/pipelines/{pipeline_id}", response_model=PipelineRead)
def get_pipeline(
    pipeline_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    pipeline = (
        db.query(Pipeline)
        .filter(Pipeline.id == pipeline_id, Pipeline.user_id == current_user.id)
        .first()
    )
    if not pipeline:
        raise HTTPException(status_code=404, detail="Not found")
    return pipeline

@pipeline_router.post("/pipelines", response_model=PipelineRead, status_code=status.HTTP_201_CREATED)
def create_pipeline(
    pipeline_in: PipelineCreate,
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    pipeline = Pipeline(
        name=pipeline_in.name,
        description=pipeline_in.description,
        status=pipeline_in.status,
        user_id=current_user.id,
    )
    db.add(pipeline)
    db.commit()
    db.refresh(pipeline)
    return pipeline

@pipeline_router.put("/pipelines/{pipeline_id}", response_model=PipelineRead)
def update_pipeline(
    pipeline_in: PipelineUpdate,
    pipeline_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    pipeline = (
        db.query(Pipeline)
        .filter(Pipeline.id == pipeline_id, Pipeline.user_id == current_user.id)
        .first()
    )
    if not pipeline:
        raise HTTPException(status_code=404, detail="Not found")
    if pipeline_in.name is not None:
        pipeline.name = pipeline_in.name
    if pipeline_in.description is not None:
        pipeline.description = pipeline_in.description
    if pipeline_in.status is not None:
        pipeline.status = pipeline_in.status
    db.commit()
    db.refresh(pipeline)
    return pipeline

@pipeline_router.delete("/pipelines/{pipeline_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_pipeline(
    pipeline_id: int = Path(...),
    db: Session = Depends(get_db),
    current_user: Any = Depends(get_current_user),
):
    pipeline = (
        db.query(Pipeline)
        .filter(Pipeline.id == pipeline_id, Pipeline.user_id == current_user.id)
        .first()
    )
    if not pipeline:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(pipeline)
    db.commit()
    return None
