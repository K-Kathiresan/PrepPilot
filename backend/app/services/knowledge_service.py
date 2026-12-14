from datetime import datetime, timedelta, timezone

from sqlalchemy.orm import Session

from app.models.company import CompanyKnowledge
from app.schemas.company import (
    CompanyResearchRequest,
    CompanyIntelligenceResponse
)


CACHE_VALIDITY_DAYS = 30


def get_company_knowledge(
    db: Session,
    request: CompanyResearchRequest
) -> CompanyKnowledge | None:

    return db.query(CompanyKnowledge).filter_by(
        company_name=request.company_name.strip().lower(),
        target_role=request.target_role.strip().lower(),
        hiring_type=request.hiring_type,
        graduation_year=request.graduation_year
    ).first()


def is_knowledge_fresh(
    knowledge: CompanyKnowledge
) -> bool:

    updated_at = knowledge.updated_at

    if updated_at.tzinfo is None:
        updated_at = updated_at.replace(tzinfo=timezone.utc)

    return datetime.now(timezone.utc) - updated_at < timedelta(
        days=CACHE_VALIDITY_DAYS
    )


def save_company_knowledge(
    db: Session,
    request: CompanyResearchRequest,
    intelligence: CompanyIntelligenceResponse
) -> CompanyKnowledge:

    knowledge = get_company_knowledge(db, request)

    if knowledge is None:
        knowledge = CompanyKnowledge(
            company_name=request.company_name.strip().lower(),
            target_role=request.target_role.strip().lower(),
            hiring_type=request.hiring_type,
            graduation_year=request.graduation_year
        )

        db.add(knowledge)

    knowledge.intelligence_data = intelligence.model_dump(
        mode="json"
    )

    knowledge.verification_status = intelligence.verification_status
    knowledge.updated_at = datetime.now(timezone.utc)

    try:
        db.commit()
        db.refresh(knowledge)

    except Exception:
        db.rollback()
        raise

    return knowledge