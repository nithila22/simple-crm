from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

stats_router = APIRouter()

@stats_router.get("/stats/pipeline")
def get_pipeline_stats(
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """
    Retrieve counts of contacts grouped by their status.
    Pagination parameters are accepted but not applied to aggregation results.
    """
    # Lazy import to avoid circular imports at module load time
    from app.models.contacts import Contact

    # Aggregate counts per status, applying pagination for safety
    results = (
        db.query(Contact.status, func.count(Contact.id))
        .group_by(Contact.status)
        .offset(offset)
        .limit(limit)
        .all()
    )

    # Ensure all expected statuses are present in the response
    status_keys = ["Lead", "Prospect", "Customer", "Churned"]
    data = {key: 0 for key in status_keys}
    for status, count in results:
        if status in data:
            data[status] = count
    return data
