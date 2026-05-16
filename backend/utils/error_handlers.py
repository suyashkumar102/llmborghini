import logging

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from openai import OpenAIError

logger = logging.getLogger(__name__)


def register_error_handlers(app: FastAPI) -> None:
    """Attach all global exception handlers to the app instance."""

    # ── 422 Validation errors ─────────────────────────────────────────────────
    @app.exception_handler(RequestValidationError)
    async def validation_error_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        errors = [
            {
                "field": " → ".join(str(loc) for loc in err["loc"]),
                "message": err["msg"],
                "type": err["type"],
            }
            for err in exc.errors()
        ]
        logger.warning("Validation error on %s: %s", request.url.path, errors)
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={
                "status": "error",
                "error": "Validation failed",
                "detail": errors,
            },
        )

    # ── OpenAI errors ─────────────────────────────────────────────────────────
    @app.exception_handler(OpenAIError)
    async def openai_error_handler(
        request: Request, exc: OpenAIError
    ) -> JSONResponse:
        logger.error("OpenAI API error: %s", exc)
        return JSONResponse(
            status_code=status.HTTP_502_BAD_GATEWAY,
            content={
                "status": "error",
                "error": "AI service unavailable",
                "detail": str(exc),
            },
        )

    # ── Value errors (malformed AI response) ──────────────────────────────────
    @app.exception_handler(ValueError)
    async def value_error_handler(
        request: Request, exc: ValueError
    ) -> JSONResponse:
        logger.error("ValueError: %s", exc)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "status": "error",
                "error": "Processing failed",
                "detail": str(exc),
            },
        )

    # ── Catch-all ─────────────────────────────────────────────────────────────
    @app.exception_handler(Exception)
    async def generic_error_handler(
        request: Request, exc: Exception
    ) -> JSONResponse:
        logger.exception("Unhandled exception on %s", request.url.path)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={
                "status": "error",
                "error": "Internal server error",
                "detail": "An unexpected error occurred. Please try again.",
            },
        )
