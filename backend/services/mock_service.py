import logging

from schemas.request import GenerateRequest
from schemas.response import GenerateResponse, ProjectResponse

logger = logging.getLogger(__name__)


class MockService:
    """
    Returns deterministic placeholder data shaped exactly like
    the real OpenAI response.
    """

    async def generate(self, payload: GenerateRequest) -> GenerateResponse:

        logger.info(
            "MockService: generating placeholder response for %d projects",
            len(payload.projects),
        )

        projects = [
            ProjectResponse(
                project_name=p.project_name,

                optimized_summary=(
                    f"Developed {p.project_name} using {p.tech_stack} "
                    "to build a scalable and production-ready solution."
                ),

                technologies=[
                    tech.strip()
                    for tech in p.tech_stack.split(",")
                    if tech.strip()
                ],

                key_features=[
                    "Implemented modular scalable architecture",
                    "Optimized backend and frontend performance",
                    "Improved maintainability and deployment workflow",
                ],
            )
            for p in payload.projects
        ]

        # Collect all technologies
        all_skills = []

        for p in payload.projects:
            for tech in p.tech_stack.split(","):
                tech = tech.strip()

                if tech and tech not in all_skills:
                    all_skills.append(tech)

        return GenerateResponse(
            status="success",
            source="mock",

            career_objective=(
                "Motivated Full-Stack Developer with experience building "
                "scalable AI-powered applications using modern web "
                "technologies and backend systems."
            ),

            technical_skills=all_skills,

            projects=projects,
        )