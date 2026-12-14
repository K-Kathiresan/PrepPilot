from typing import Literal

from pydantic import BaseModel, Field


class CompanyResearchRequest(BaseModel):
    company_name: str = Field(min_length=1)
    target_role: str = Field(min_length=1)
    hiring_type: Literal["ON_CAMPUS", "OFF_CAMPUS"]
    graduation_year: int


class RecruitmentRound(BaseModel):
    round_name: str
    description: str
    topics: list[str]

    status: Literal["CONFIRMED", "POTENTIAL"]

    evidence_basis: Literal[
        "CURRENT_OFFICIAL",
        "HISTORICAL_OFFICIAL",
        "THIRD_PARTY",
        "ROLE_BASED_INFERENCE"
    ]

    source_urls: list[str]


class ResearchSource(BaseModel):
    title: str
    url: str
    source_type: Literal["OFFICIAL", "THIRD_PARTY"]
    applicable_batch: str | None = None


class CompanyIntelligenceResponse(BaseModel):
    company_name: str
    target_role: str
    hiring_type: str
    graduation_year: int

    overview: str
    recruitment_rounds: list[RecruitmentRound]
    preparation_topics: list[str]
    eligibility_criteria: list[str]

    verification_status: Literal[
        "VERIFIED",
        "PARTIALLY_VERIFIED",
        "UNVERIFIED"
    ]

    limitations: list[str]
    sources: list[ResearchSource]