import logging

from fastapi import APIRouter, HTTPException
from google.genai import errors

from app.schemas.learning import (
    LearningRequest,
    LearningResponse,
)

from app.services.learning_service import (
    generate_learning_material,
)


router = APIRouter(
    prefix="/api/learning",
    tags=["Learning"]
)

logger = logging.getLogger(__name__)


def handle_learning_error(error: Exception):
    logger.exception("Learning material generation failed")

    if isinstance(error, errors.APIError):

        if error.code == 503:
            raise HTTPException(
                status_code=503,
                detail=(
                    "AI service is temporarily unavailable. "
                    "Please try again later."
                )
            )

        if error.code == 429:
            raise HTTPException(
                status_code=429,
                detail=(
                    "AI service rate limit reached. "
                    "Please try again later."
                )
            )

        raise HTTPException(
            status_code=502,
            detail="Unable to communicate with the AI service."
        )

    raise HTTPException(
        status_code=500,
        detail=(
            "Unable to generate learning material. "
            "Please try again."
        )
    )


@router.post(
    "/generate",
    response_model=LearningResponse
)
def generate(request: LearningRequest):
    try:
        return generate_learning_material(request)

    except Exception as error:
        handle_learning_error(error)