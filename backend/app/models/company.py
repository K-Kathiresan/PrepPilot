from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    JSON,
    DateTime,
    UniqueConstraint
)

from app.core.database import Base


class CompanyKnowledge(Base):

    __tablename__ = "company_knowledge"

    id = Column(Integer, primary_key=True, index=True)

    company_name = Column(String(150), nullable=False)
    target_role = Column(String(150), nullable=False)
    hiring_type = Column(String(30), nullable=False)
    graduation_year = Column(Integer, nullable=False)

    intelligence_data = Column(JSON, nullable=False)

    verification_status = Column(
        String(30),
        nullable=False,
        default="UNVERIFIED"
    )

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    updated_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    __table_args__ = (
        UniqueConstraint(
            "company_name",
            "target_role",
            "hiring_type",
            "graduation_year",
            name="uq_company_research"
        ),
    )