"""Database connection with SQLAlchemy 2.

- engine: one connection pool for the whole app.
- SessionLocal: makes a Session (a unit of work) per request.
- Base: every table model inherits from it (Step 2).
- get_db: a FastAPI dependency. FastAPI calls it for each request,
  hands the session to the endpoint, then closes it afterwards.
"""
from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import settings

engine = create_engine(
    settings.database_url,
    pool_pre_ping=True,   # test a connection before using it (MySQL closes idle ones)
    pool_recycle=3600,    # replace connections older than an hour
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Iterator[Session]:
    db = SessionLocal()
    try:
        yield db          # the endpoint runs here
    finally:
        db.close()        # always runs, even if the endpoint raised an error
