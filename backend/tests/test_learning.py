from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.main import app
from app.schemas.learning import (
    LearningRequest,
    LearningResponse,
    QuizQuestion,
)


client = TestClient(app)


def create_sample_response():
    return {
        "topic": "Docker",
        "difficulty": "BEGINNER",
        "content": {
            "overview": "Docker packages applications.",
            "why_it_matters": "It improves consistency.",
            "key_concepts": [
                {
                    "title": "Container",
                    "explanation": "An isolated application environment."
                }
            ],
            "practical_examples": [
                {
                    "title": "Running a container",
                    "explanation": "Run a Docker image.",
                    "code": "docker run hello-world"
                }
            ],
            "common_mistakes": [
                "Using unnecessarily large images."
            ],
            "interview_tips": [
                "Understand images and containers."
            ]
        },
        "quiz": [
            {
                "question": f"Sample question {i + 1}",
                "options": ["A", "B", "C", "D"],
                "correct_option_index": 0,
                "explanation": "Option A is correct."
            }
            for i in range(5)
        ],
        "flashcards": [
            {
                "question": f"Sample flashcard {i + 1}",
                "answer": "Sample answer"
            }
            for i in range(5)
        ]
    }


def test_valid_learning_request():
    request = LearningRequest(
        topic="Docker",
        difficulty="BEGINNER",
        target_role="Java Backend Developer"
    )

    assert request.topic == "Docker"
    assert request.difficulty == "BEGINNER"


def test_topic_whitespace():
    request = LearningRequest(topic="  Docker  ")

    assert request.topic == "Docker"


def test_empty_topic():
    with pytest.raises(ValidationError):
        LearningRequest(topic="   ")


def test_invalid_difficulty():
    with pytest.raises(ValidationError):
        LearningRequest(
            topic="Docker",
            difficulty="EXPERT"
        )


def test_invalid_correct_option():
    with pytest.raises(ValidationError):
        QuizQuestion(
            question="Sample question",
            options=["A", "B", "C", "D"],
            correct_option_index=4,
            explanation="Sample explanation"
        )


def test_invalid_option_count():
    with pytest.raises(ValidationError):
        QuizQuestion(
            question="Sample question",
            options=["A", "B"],
            correct_option_index=0,
            explanation="Sample explanation"
        )


def test_valid_learning_response():
    response = LearningResponse.model_validate(
        create_sample_response()
    )

    assert len(response.quiz) == 5
    assert len(response.flashcards) == 5


def test_invalid_quiz_count():
    data = create_sample_response()
    data["quiz"] = data["quiz"][:3]

    with pytest.raises(ValidationError):
        LearningResponse.model_validate(data)


def test_invalid_flashcard_count():
    data = create_sample_response()
    data["flashcards"] = []

    with pytest.raises(ValidationError):
        LearningResponse.model_validate(data)


@patch("app.api.learning.generate_learning_material")
def test_generate_learning_endpoint(mock_generate):
    mock_generate.return_value = (
        LearningResponse.model_validate(
            create_sample_response()
        )
    )

    response = client.post(
        "/api/learning/generate",
        json={
            "topic": "Docker",
            "difficulty": "BEGINNER"
        }
    )

    assert response.status_code == 200
    assert response.json()["topic"] == "Docker"
    assert len(response.json()["quiz"]) == 5
    assert len(response.json()["flashcards"]) == 5

    mock_generate.assert_called_once()


def test_invalid_learning_endpoint_request():
    response = client.post(
        "/api/learning/generate",
        json={"topic": ""}
    )

    assert response.status_code == 422


@patch("app.api.learning.generate_learning_material")
def test_learning_service_failure(mock_generate):
    mock_generate.side_effect = RuntimeError(
        "Simulated AI failure"
    )

    response = client.post(
        "/api/learning/generate",
        json={"topic": "Docker"}
    )

    assert response.status_code == 500