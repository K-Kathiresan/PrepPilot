
import logging
import requests

from google.genai import errors

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.company import (
    CompanyResearchRequest,
    CompanyIntelligenceResponse
)
from app.services.company_service import research_company
from app.services.knowledge_service import (
    get_company_knowledge,
    is_knowledge_fresh,
    save_company_knowledge
)


logger = logging.getLogger(__name__)


router = APIRouter(
    prefix="/api/company",
    tags=["Company Intelligence"]
)


@router.post(
    "/research",
    response_model=CompanyIntelligenceResponse
)
def research(
    request: CompanyResearchRequest,
    db: Session = Depends(get_db)
):

    try:
        knowledge = get_company_knowledge(db, request)

        if knowledge and is_knowledge_fresh(knowledge):

            logger.info("Company knowledge cache HIT")

            return CompanyIntelligenceResponse.model_validate(
                knowledge.intelligence_data
            )

        logger.info("Company knowledge cache MISS")

        intelligence = research_company(request)

        # Temporary safeguard until evidence validation is implemented
        for recruitment_round in intelligence.recruitment_rounds:
            recruitment_round.status = "POTENTIAL"

        intelligence.verification_status = "UNVERIFIED"

        intelligence.limitations.append(
            "Recruitment information is provisional and "
            "requires further evidence validation."
        )

        save_company_knowledge(
            db,
            request,
            intelligence
        )

        logger.info("Company knowledge saved successfully")

        return intelligence

    except errors.APIError as exc:

        logger.exception("Gemini API request failed")

        if exc.code == 429:
            raise HTTPException(
                status_code=429,
                detail="AI service quota or rate limit reached. Please try again later."
            )

        if exc.code == 503:
            raise HTTPException(
                status_code=503,
                detail="AI service is temporarily unavailable. Please try again later."
            )

        raise HTTPException(
            status_code=502,
            detail="AI service could not complete the research."
        )

    except requests.RequestException:

        logger.exception("Web search service failed")

        raise HTTPException(
            status_code=503,
            detail="Web research service is currently unavailable."
        )

    except Exception:

        logger.exception("Company research failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to complete company research."
        )