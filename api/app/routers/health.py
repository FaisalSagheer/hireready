from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.db import get_db

router = APIRouter(tags=["health"])


@router.get("/health")
def health(db: Session = Depends(get_db)) -> dict:
    """Returns ok if the API is running AND can reach the database."""
    db.execute(text("SELECT 1"))
    return {"status": "ok", "database": "ok"}
