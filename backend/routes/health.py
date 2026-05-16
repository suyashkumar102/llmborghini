from fastapi import APIRouter, status
from pydantic import BaseModel

from config import get_settings

router = APIRouter(tags=["Health"])
settings = get_settings()


class HealthResponse(BaseModel):
    status: str
    app: str
    version: str
    ai_enabled: bool


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Health check",
)
async def health_check() -> HealthResponse:
    """Returns API status and configuration summary."""
    return HealthResponse(
        status="ok",
        app=settings.app_name,
        version=settings.app_version,
        ai_enabled=settings.use_ai,
    )
