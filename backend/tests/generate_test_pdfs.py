from pathlib import Path
import pymupdf


OUTPUT_DIR = Path(__file__).resolve().parent / "fixtures"
OUTPUT_DIR.mkdir(exist_ok=True)

RESUME_TEXT = """KATHIRESAN K

Software Engineering Candidate

TECHNICAL SKILLS
Java, Spring Boot, Python, MySQL, REST APIs

PROJECTS
resQ - Animal Rescue Platform
PrepPilot - Placement Preparation Platform

EDUCATION
B.E. Computer Science and Engineering
Saveetha Engineering College
"""


# Create a native text page
def create_native_page(document):
    page = document.new_page()

    page.insert_text(
        (50, 70),
        RESUME_TEXT,
        fontsize=12
    )

    return page


# Convert native text into an image
with pymupdf.open() as source:
    page = create_native_page(source)
    pixmap = page.get_pixmap(dpi=200)
    image_bytes = pixmap.tobytes("png")


# Create a scanned PDF
with pymupdf.open() as scanned:
    page = scanned.new_page()

    page.insert_image(
        page.rect,
        stream=image_bytes
    )

    scanned.save(OUTPUT_DIR / "scanned_resume.pdf")


# Create a hybrid PDF
with pymupdf.open() as hybrid:

    # Page 1: Native text
    create_native_page(hybrid)

    # Page 2: Image-based text
    page = hybrid.new_page()

    page.insert_image(
        page.rect,
        stream=image_bytes
    )

    hybrid.save(OUTPUT_DIR / "hybrid_resume.pdf")


# Create a blank PDF
with pymupdf.open() as blank:
    blank.new_page()
    blank.save(OUTPUT_DIR / "blank_resume.pdf")


print("Test PDFs generated successfully!")

for file in OUTPUT_DIR.glob("*.pdf"):
    print(file.name)