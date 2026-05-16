from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):

    # ─────────────────────────────────────────
    # Application
    # ─────────────────────────────────────────

    app_name: str = "Resume Intelligence API"
    app_version: str = "1.0.0"
    debug: bool = False

    # ─────────────────────────────────────────
    # Server
    # ─────────────────────────────────────────

    host: str = "0.0.0.0"
    port: int = 8000

    # ─────────────────────────────────────────
    # CORS
    # ─────────────────────────────────────────

    allowed_origins: str = (
        "http://localhost:5173,http://localhost:3000"
    )

    # ─────────────────────────────────────────
    # Groq
    # ─────────────────────────────────────────

    groq_api_key: str = ""

    openai_model: str = "llama-3.3-70b-versatile"

    openai_max_tokens: int = 2048

    openai_temperature: float = 0.4

    # ─────────────────────────────────────────
    # Feature Flags
    # ─────────────────────────────────────────

    use_ai: bool = True

    # ─────────────────────────────────────────
    # Pydantic Settings
    # ─────────────────────────────────────────

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # ─────────────────────────────────────────
    # Helpers
    # ─────────────────────────────────────────

    @property
    def cors_origins(self) -> list[str]:
        return [
            origin.strip()
            for origin in self.allowed_origins.split(",")
        ]


@lru_cache
def get_settings() -> Settings:
    return Settings()