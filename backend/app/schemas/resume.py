from typing import Literal
from pydantic import BaseModel


class ResumeExtractionResponse(BaseModel):
    filename: str
    page_count: int
    word_count: int
    extracted_text: str
    extraction_method: Literal["native", "ocr", "hybrid"]
    ocr_pages: int