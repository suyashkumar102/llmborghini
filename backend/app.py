from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import get_settings
from routes import generate_router, health_router
from utils import register_error_handlers, setup_logging

settings = get_settings()


def create_app() -> FastAPI:
    """
    Application factory.

    Creates and configures the FastAPI instance:
    - Logging
    - OpenAPI metadata
    - CORS middleware
    - Error handlers
    - Route registration
    """
    setup_logging(debug=settings.debug)

    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description=(
            "AI-powered resume intelligence extraction API. "
            "Parses project details and work experience into "
            "structured, ATS-optimised resume content."
        ),
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
    )

    # ── CORS ──────────────────────────────────────────────────
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # ── Error handlers ────────────────────────────────────────
    register_error_handlers(app)

    # ── Routes ────────────────────────────────────────────────
    app.include_router(health_router)
    app.include_router(generate_router)

    return app


app = create_app()
