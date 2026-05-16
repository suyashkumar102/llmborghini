import uvicorn

from app import app  # noqa: F401 — re-exported for `uvicorn main:app`
from config import get_settings

if __name__ == "__main__":
    settings = get_settings()
    uvicorn.run(
        "app:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
        log_level="debug" if settings.debug else "info",
    )
