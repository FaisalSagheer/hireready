from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routers import health

app = FastAPI(title=settings.app_name)

# CORS: lets the browser call this API from the Next.js site (another origin).
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api")

# STEP 1 EXERCISE (yours): create app/routers/meta.py with GET /api/version
# and include it here. See README.md.
