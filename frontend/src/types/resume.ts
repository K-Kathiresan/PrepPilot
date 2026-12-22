
export type ExtractionMethod = "native" | "ocr" | "hybrid";

export interface ResumeExtractionResponse {
  filename: string;
  page_count: number;
  word_count: number;
  extracted_text: string;
  extraction_method: ExtractionMethod;
  ocr_pages: number;
}
