from pydantic import BaseModel, Field


class AnalysisRequest(BaseModel):
    resume_text: str = Field(min_length=1)
    job_description: str = Field(min_length=1)


class PreparationPlan(BaseModel):
    lock_in: list[str]
    revise: list[str]
    glance: list[str]


class AnalysisResponse(BaseModel):
    target_role: str
    match_score: int = Field(ge=0, le=100)
    summary: str
    matching_skills: list[str]
    missing_skills: list[str]
    missing_ats_keywords: list[str]
    preparation_plan: PreparationPlan