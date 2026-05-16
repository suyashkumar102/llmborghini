from pydantic import BaseModel, Field, field_validator


class ProjectItem(BaseModel):
    project_name: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Name of the project",
        examples=["Distributed Cache System"],
    )
    project_description: str = Field(
        ...,
        min_length=10,
        max_length=2000,
        description="What the project does, goals, and your role",
        examples=["Built a Redis-backed distributed cache that reduced DB load by 60%..."],
    )
    tech_stack: str = Field(
        ...,
        min_length=1,
        max_length=500,
        description="Comma-separated list of technologies used",
        examples=["React, Node.js, Redis, PostgreSQL, Docker"],
    )

    @field_validator("project_name", "project_description", "tech_stack", mode="before")
    @classmethod
    def strip_whitespace(cls, v: str) -> str:
        return v.strip()

    @field_validator("tech_stack", mode="after")
    @classmethod
    def parse_tech_stack(cls, v: str) -> str:
        """Normalise spacing around commas."""
        return ", ".join(t.strip() for t in v.split(",") if t.strip())


class GenerateRequest(BaseModel):
    projects: list[ProjectItem] = Field(
        ...,
        min_length=1,
        max_length=6,
        description="Between 1 and 6 project entries",
    )
    work_experience: str = Field(
        ...,
        min_length=10,
        max_length=3000,
        description="Internship or work experience details",
        examples=["Software Engineering Intern at Acme Corp (June–Aug 2024). Worked on..."],
    )

    @field_validator("work_experience", mode="before")
    @classmethod
    def strip_experience(cls, v: str) -> str:
        return v.strip()

    model_config = {
        "json_schema_extra": {
            "example": {
                "projects": [
                    {
                        "project_name": "Distributed Cache System",
                        "project_description": "Built a write-through Redis cache layer for a high-traffic e-commerce platform, reducing average DB query latency by 60%.",
                        "tech_stack": "Node.js, Redis, PostgreSQL, Docker",
                    }
                ],
                "work_experience": "Software Engineering Intern at Acme Corp (Jun–Aug 2024). Designed and deployed a CI/CD pipeline cutting release time by 40%.",
            }
        }
    }
