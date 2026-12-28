from typing import Literal

from pydantic import BaseModel, Field, field_validator


class LearningRequest(BaseModel):
    topic: str = Field(min_length=2, max_length=150)

    difficulty: Literal[
        "BEGINNER",
        "INTERMEDIATE",
        "ADVANCED"
    ] = "BEGINNER"

    target_role: str | None = Field(
        default=None,
        max_length=150
    )

    @field_validator("topic", mode="before")
    @classmethod
    def clean_topic(cls, value):
        if isinstance(value, str):
            return value.strip()

        return value


class KeyConcept(BaseModel):
    title: str
    explanation: str


class PracticalExample(BaseModel):
    title: str
    explanation: str
    code: str | None = None


class LearningContent(BaseModel):
    overview: str
    why_it_matters: str
    key_concepts: list[KeyConcept]
    practical_examples: list[PracticalExample]
    common_mistakes: list[str]
    interview_tips: list[str]


class QuizQuestion(BaseModel):
    question: str

    options: list[str] = Field(
        min_length=4,
        max_length=4
    )

    correct_option_index: int = Field(
        ge=0,
        le=3
    )

    explanation: str


class Flashcard(BaseModel):
    question: str
    answer: str


class LearningResponse(BaseModel):
    topic: str

    difficulty: Literal[
        "BEGINNER",
        "INTERMEDIATE",
        "ADVANCED"
    ]

    content: LearningContent

    quiz: list[QuizQuestion] = Field(
        min_length=5,
        max_length=5
    )

    flashcards: list[Flashcard] = Field(
        min_length=5,
        max_length=5
    )