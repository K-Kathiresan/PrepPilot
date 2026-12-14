import logging

from fastapi import APIRouter, UploadFile, File, HTTPException
from starlette.concurrency import run_in_threadpool

from app.services.resume_service import (
    extract_resume_text,
    OCRExtractionError
)
from app.schemas.resume import ResumeExtractionResponse


logger = logging.getLogger(__name__)


router = APIRouter(
    prefix="/api/resume",
    tags=["Resume"]
)

MAX_FILE_SIZE = 5 * 1024 * 1024


@router.post(
    "/upload",
    response_model=ResumeExtractionResponse
)
async def upload_resume(file: UploadFile = File(...)):

    try:
        # Validate file type
        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are supported."
            )

        # Read uploaded file
        file_content = await file.read(MAX_FILE_SIZE + 1)

        # Validate empty file
        if not file_content:
            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        # Validate file size
        if len(file_content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="File size must not exceed 5 MB."
            )

        # Extract resume text
        result = await run_in_threadpool(
            extract_resume_text,
            file_content
        )

        # Return extraction response
        return ResumeExtractionResponse(
            filename=file.filename or "resume.pdf",
            **result
        )

    except OCRExtractionError as exc:
        logger.exception("Resume OCR extraction failed.")

        raise HTTPException(
            status_code=500,
            detail="OCR processing failed. Please try again later."
        ) from exc

    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=str(exc)
        ) from exc

    finally:
        await file.close()