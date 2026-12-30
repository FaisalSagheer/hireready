"""Run with: docker compose exec api pytest

The tests use SQLite in memory so they don't need MySQL running.
"""
import os

os.environ["DATABASE_URL"] = "sqlite://"

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402

client = TestClient(app)


def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "database": "ok"}


# STEP 1 EXERCISE: uncomment when you've added /api/version
# def test_version():
#     res = client.get("/api/version")
#     assert res.status_code == 200
#     assert res.json()["name"] == "HireReady API"
