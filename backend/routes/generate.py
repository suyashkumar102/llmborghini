import logging

from fastapi import APIRouter, Depends, status

from schemas import GenerateRequest, GenerateResponse
from services.resume_service import ResumeService, get_resume_service

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/generate", tags=["Resume Generation"])


@router.post(
    "",
    response_model=GenerateResponse,
    status_code=status.HTTP_200_OK,
    summary="Generate AI-powered resume content",
    description=(
        "Accepts project details and work experience, then returns structured, "
        "ATS-optimised resume content. Powered by OpenAI when USE_AI=true, "
        "otherwise returns mock data for development."
    ),
    responses={
        200: {"description": "Successfully generated resume content"},
        422: {"description": "Request validation failed"},
        502: {"description": "AI service unavailable"},
        500: {"description": "Internal server error"},
    },
)
async def generate_resume(
    payload: GenerateRequest,
    service: ResumeService = Depends(get_resume_service),
) -> GenerateResponse:
    """
    **POST /generate**

    Request body:
    ```json
    {
      "projects": [
        {
          "project_name": "My Project",
          "project_description": "What it does...",
          "tech_stack": "React, Node.js, PostgreSQL"
        }
      ],
      "work_experience": "Intern at XYZ Corp..."
    }
    ```
    """
    logger.info(
        "POST /generate — projects=%d, experience_len=%d",
        len(payload.projects),
        len(payload.work_experience),
    )
    result = await service.generate(payload)
    logger.info("POST /generate — completed, source=%s", result.source)
    return result
