"""App settings, read from environment variables (or a .env file).

pydantic-settings validates the types for us: if DATABASE_URL is missing,
the app refuses to start with a clear error instead of failing later.
"""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "HireReady API"
    # mysql+pymysql://USER:PASSWORD@HOST:PORT/DATABASE
    database_url: str
    # Origins allowed to call the API from a browser (the Next.js app)
    cors_origins: list[str] = ["http://localhost:3000"]


settings = Settings()
