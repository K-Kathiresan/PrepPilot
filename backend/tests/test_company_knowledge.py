from app.core.database import SessionLocal
from app.schemas.company import (
    CompanyResearchRequest,
    CompanyIntelligenceResponse
)
from app.services.knowledge_service import (
    get_company_knowledge,
    save_company_knowledge,
    is_knowledge_fresh
)


request = CompanyResearchRequest(
    company_name="PrepPilot Test Company",
    target_role="Software Engineer",
    hiring_type="ON_CAMPUS",
    graduation_year=2027
)


mock_intelligence = CompanyIntelligenceResponse(
    company_name=request.company_name,
    target_role=request.target_role,
    hiring_type=request.hiring_type,
    graduation_year=request.graduation_year,
    overview="Temporary mock data for cache testing.",
    recruitment_rounds=[
        {
            "round_name": "Technical Interview",
            "description": "Mock technical interview round.",
            "topics": ["Java", "SQL", "DSA"],
            "status": "POTENTIAL",
            "evidence_basis": "ROLE_BASED_INFERENCE",
            "source_urls": []
        }
    ],
    preparation_topics=["Java", "SQL", "DSA"],
    eligibility_criteria=[],
    verification_status="UNVERIFIED",
    limitations=["Mock data. Not real recruitment information."],
    sources=[]
)


db = SessionLocal()

try:
    saved = save_company_knowledge(
        db,
        request,
        mock_intelligence
    )

    print("Knowledge saved:", saved.id)

    retrieved = get_company_knowledge(db, request)

    assert retrieved is not None

    print("Knowledge retrieved:", retrieved.company_name)
    print("Knowledge fresh:", is_knowledge_fresh(retrieved))

    assert retrieved.intelligence_data == mock_intelligence.model_dump(
        mode="json"
    )

    assert is_knowledge_fresh(retrieved)

    print("JSON validation: PASSED")
    print("Knowledge Base test: PASSED")

finally:
    db.close()