from pydantic import BaseModel
from typing import List


class ProjectResponse(BaseModel):
    project_name: str
    optimized_summary: str
    technologies: List[str]
    key_features: List[str]


class GenerateResponse(BaseModel):
    status: str
    source: str

    career_objective: str

    technical_skills: List[str]

    projects: List[ProjectResponse]