import logging

from fastapi import APIRouter, HTTPException

from app.schemas.analysis import AnalysisRequest, AnalysisResponse
from app.services.analysis_service import analyze_resume


router = APIRouter(prefix="/api/analysis", tags=["Analysis"])

logger = logging.getLogger(__name__)


@router.post("", response_model=AnalysisResponse)
def analyze(request: AnalysisRequest):
    try:
        return analyze_resume(request)

    except Exception:
        logger.exception("Resume analysis failed")

        raise HTTPException(
            status_code=500,
            detail="Resume analysis failed. Please try again."
        )