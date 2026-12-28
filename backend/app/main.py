from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.database import engine
from app.api.resume import router as resume_router
from app.api.analysis import router as analysis_router
from app.api.company import router as company_router
from app.api.interview import router as interview_router
from app.api.learning import router as learning_router


app = FastAPI(
    title="PrepPilot API",
    description="AI-powered personalised placement preparation platform",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)


app.include_router(resume_router)
app.include_router(analysis_router)
app.include_router(company_router)
app.include_router(interview_router)
app.include_router(learning_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to PrepPilot API"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "PrepPilot Backend",
        "version": "1.0.0"
    }


@app.get("/api/health/db")
def database_health():
    try:
        with engine.connect() as connection:
            database = connection.execute(
                text("SELECT DATABASE()")
            ).scalar()

        return {
            "status": "connected",
            "database": database
        }

    except SQLAlchemyError:
        raise HTTPException(
            status_code=503,
            detail="Database connection unavailable"
        )