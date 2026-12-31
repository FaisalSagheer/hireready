# HireReady

Interview prep practice app, rebuilt with **Next.js** (frontend), **FastAPI** (backend API) and **MySQL** (database), run locally with Docker, then deployed.

```
web/   Next.js 16 (App Router, TypeScript, Tailwind 4) → localhost:3000
api/   FastAPI + SQLAlchemy 2 + Alembic       → localhost:8000
db     MySQL 8.4 in Docker                    → localhost:3307
```

## Run it

You need Docker Desktop.

```bash
cp .env.example .env              # then change the passwords
docker compose up --build
```

- Website: http://localhost:3000 (the badge at the top turns green when the API and MySQL are connected)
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
| 6 | Next.js pages: Learn and Study calling the API (layout, navigation and home page are done) | Together |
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

## Step 1B exercise (UI)

The layout, navigation, level switch and home page are done. Your task: a footer that shows the API version from your `/api/version` endpoint.

1. Create `web/src/components/Footer.tsx`. Make it an **async Server Component** that calls
   `apiGet<{ name: string; version: string }>("/api/version")` from `@/lib/api` and shows
   "HireReady · API v0.1.0".
2. If the API is down, the footer should still render (use try/catch and show "API offline").
3. Add `<Footer />` to `web/src/app/layout.tsx` where the comment is.
4. Run `npm run build` in `web/`. Next.js 16 has Cache Components on, so a server-side fetch
   needs either `"use cache"` in the component or a `<Suspense>` boundary around it.
   Read the error message it gives you and pick one. (Docs: `web/node_modules/next/dist/docs/`.)

Server Components can't call `http://localhost:8000` inside Docker, because "localhost" there is the web container itself. Use `http://api:8000` on the server. Think about how `api.ts` could pick the right URL (hint: an extra `API_URL_INTERNAL` environment variable).
