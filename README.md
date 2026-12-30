# HireReady

Interview prep practice app, rebuilt with **Next.js** (frontend), **FastAPI** (backend API) and **MySQL** (database), run locally with Docker, then deployed.

```
web/   Next.js 16 (App Router, TypeScript)   → localhost:3000   (Step 6)
api/   FastAPI + SQLAlchemy 2 + Alembic       → localhost:8000
db     MySQL 8.4 in Docker                    → localhost:3307
```

## Run it

You need Docker Desktop.

```bash
cp .env.example .env              # then change the passwords
docker compose up --build
```

- API docs (Swagger, try endpoints in the browser): http://localhost:8000/docs
- Health check: http://localhost:8000/api/health → `{"status":"ok","database":"ok"}`
- Tests: `docker compose exec api pytest`

## Roadmap (we build it step by step)

| Step | What | Who writes it |
|---|---|---|
| 1 | Skeleton: Docker, MySQL, FastAPI, health check | Claude, plus your exercise: `/api/version` |
| 2 | Models and migrations: topics, questions, problems, scenarios (SQLAlchemy + Alembic), seed script | Claude sets up; you write one model |
| 3 | Read API: list and filter questions by topic and level, pagination | You, with review |
| 4 | Auth: sign-up, login, JWT, password hashing, `current_user` dependency | Together |
| 5 | Progress and timed tests: save answers, attempts, score history | You, with review |
| 6 | Next.js frontend: Learn, Timed test, Study pages calling the API | Together |
| 7 | Admin panel: create, edit and delete questions (admin role) | You, with review |
| 8 | Coding and scenarios tabs (code runs in the browser; results saved to the API) | Together |
| 9 | Deploy | Later |

## Step 1 exercise

1. Create `api/app/routers/meta.py` with a router that has `GET /version` returning
   `{"name": settings.app_name, "version": "0.1.0"}`.
2. Include it in `app/main.py` with `prefix="/api"`.
3. Open http://localhost:8000/docs and try it.
4. Uncomment `test_version` in `api/tests/test_health.py` and run the tests.

Hint: copy the shape of `app/routers/health.py`. This endpoint doesn't need the database.
