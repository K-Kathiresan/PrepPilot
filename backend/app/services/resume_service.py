import os
import pymupdf


OCR_LANGUAGE = "eng"
OCR_DPI = 300
OCR_TESSDATA = os.getenv("TESSDATA_PREFIX")


class OCRExtractionError(Exception):
    pass


def extract_resume_text(file_content: bytes) -> dict:
    try:
        with pymupdf.open(
            stream=file_content,
            filetype="pdf"
        ) as document:

            if document.needs_pass:
                raise ValueError(
                    "Password-protected PDFs are not supported."
                )

            page_count = len(document)
            extracted_pages = []
            ocr_pages = 0

            for page in document:

                # Native text extraction
                page_text = page.get_text(sort=True).strip()

                # OCR fallback for scanned pages
                if not page_text:
                    try:
                        text_page = page.get_textpage_ocr(
                            language=OCR_LANGUAGE,
                            dpi=OCR_DPI,
                            full=True,
                            tessdata=OCR_TESSDATA
                        )

                        page_text = page.get_text(
                            textpage=text_page,
                            sort=True
                        ).strip()

                        ocr_pages += 1

                    except Exception as exc:
                        raise OCRExtractionError(
                            f"OCR failed on page {page.number + 1}."
                        ) from exc

                extracted_pages.append(page_text)

        # Combine extracted text from all pages
        extracted_text = "\n".join(extracted_pages)

        # Remove unnecessary whitespace and empty lines
        cleaned_text = "\n".join(
            line.strip()
            for line in extracted_text.splitlines()
            if line.strip()
        )

        if not cleaned_text:
            raise ValueError(
                "No readable text found in the PDF."
            )

        # Determine extraction method
        if ocr_pages == 0:
            extraction_method = "native"
        elif ocr_pages == page_count:
            extraction_method = "ocr"
        else:
            extraction_method = "hybrid"

        return {
            "page_count": page_count,
            "word_count": len(cleaned_text.split()),
            "extracted_text": cleaned_text,
            "extraction_method": extraction_method,
            "ocr_pages": ocr_pages
        }

    except pymupdf.FileDataError as exc:
        raise ValueError(
            "Invalid or corrupted PDF file."
        ) from exc