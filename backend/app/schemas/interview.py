
from typing import Literal

from pydantic import BaseModel, Field


class InterviewContext(BaseModel):
    resume_text: str = Field(min_length=1)
    job_description: str = Field(min_length=1)
    company_context: str | None = None


class InterviewQuestion(BaseModel):
    question: str
    category: Literal[
        "TECHNICAL",
        "PROJECT",
        "BEHAVIORAL",
        "HR"
    ]
    difficulty: Literal[
        "EASY",
        "MEDIUM",
        "HARD"
    ]


class AnswerEvaluation(BaseModel):
    score: int = Field(ge=0, le=100)
    feedback: str
    strengths: list[str]
    improvements: list[str]
    suggested_answer: str


class InterviewTurn(BaseModel):
    question: InterviewQuestion
    answer: str = Field(min_length=1)
    evaluation: AnswerEvaluation


class InterviewStartRequest(InterviewContext):
    total_questions: int = Field(default=5, ge=5, le=15)


class InterviewStartResponse(BaseModel):
    target_role: str
    total_questions: int
    first_question: InterviewQuestion


class InterviewAnswerRequest(InterviewContext):
    total_questions: int = Field(default=5, ge=5, le=15)
    history: list[InterviewTurn] = Field(
        default_factory=list,
        max_length=14
    )
    current_question: InterviewQuestion
    answer: str = Field(min_length=1)


class InterviewAnswerResponse(BaseModel):
    evaluation: AnswerEvaluation
    next_question: InterviewQuestion | None = None
    questions_completed: int
    interview_completed: bool


class InterviewSummaryRequest(InterviewContext):
    history: list[InterviewTurn] = Field(
        min_length=1,
        max_length=15
    )


class InterviewSummaryResponse(BaseModel):
    overall_score: int = Field(ge=0, le=100)
    performance_summary: str
    strengths: list[str]
    weaknesses: list[str]
    recommended_topics: list[str]
    final_feedback: str
