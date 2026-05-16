import logging

from config import get_settings
from schemas.request import GenerateRequest
from schemas.response import GenerateResponse
from .mock_service import MockService
from .openai_service import OpenAIService

logger = logging.getLogger(__name__)
settings = get_settings()


class ResumeService:
    """
    Orchestrator service.

    Routes requests to MockService (USE_AI=false) or OpenAIService (USE_AI=true).
    Adding new providers (Anthropic, Gemini, etc.) only requires adding a new
    service class and an elif branch here — zero changes to routes or schemas.
    """

    def __init__(self) -> None:
        self._mock = MockService()
        self._openai = OpenAIService()

    async def generate(self, payload: GenerateRequest) -> GenerateResponse:
        if settings.use_ai:
            logger.info("ResumeService: routing to OpenAIService")
            return await self._openai.generate(payload)

        logger.info("ResumeService: routing to MockService (USE_AI=false)")
        return await self._mock.generate(payload)


# ── Dependency-injectable singleton ──────────────────────────────────────────

_resume_service: ResumeService | None = None


def get_resume_service() -> ResumeService:
    """FastAPI dependency — returns a module-level singleton."""
    global _resume_service
    if _resume_service is None:
        _resume_service = ResumeService()
    return _resume_service
