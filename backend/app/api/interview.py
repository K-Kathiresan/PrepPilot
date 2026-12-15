
import logging

from fastapi import APIRouter, HTTPException
from google.genai import errors

from app.schemas.interview import (
    InterviewStartRequest,
    InterviewStartResponse,
    InterviewAnswerRequest,
    InterviewAnswerResponse,
    InterviewSummaryRequest,
    InterviewSummaryResponse,
)

from app.services.interview_service import (
    start_interview,
    evaluate_answer,
    summarize_interview,
)


router = APIRouter(
    prefix="/api/interview",
    tags=["Interview"]
)

logger = logging.getLogger(__name__)


def handle_interview_error(error: Exception):
    logger.exception("Interview operation failed")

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
        detail="Interview operation failed. Please try again."
    )


@router.post(
    "/start",
    response_model=InterviewStartResponse
)
def start(request: InterviewStartRequest):
    try:
        return start_interview(request)

    except Exception as error:
        handle_interview_error(error)


@router.post(
    "/answer",
    response_model=InterviewAnswerResponse
)
def answer(request: InterviewAnswerRequest):

    if len(request.history) >= request.total_questions:
        raise HTTPException(
            status_code=400,
            detail="The interview has already been completed."
        )

    try:
        return evaluate_answer(request)

    except Exception as error:
        handle_interview_error(error)


@router.post(
    "/summary",
    response_model=InterviewSummaryResponse
)
def summary(request: InterviewSummaryRequest):
    try:
        return summarize_interview(request)

    except Exception as error:
        handle_interview_error(error)
