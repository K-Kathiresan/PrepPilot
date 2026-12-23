<div align="center">

# PrepPilot

**Prepare smarter. Interview better.**

An AI-powered personalized placement preparation platform that helps students bridge the gap between their current skills and their target job requirements.

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Status](https://img.shields.io/badge/status-MVP-success)

</div>

---

## Overview

Preparing for placements often involves searching through multiple resources, understanding job requirements, researching companies, and practicing interview questions without knowing what to prioritize.

PrepPilot brings these activities together into a single platform.

It analyzes a candidate's resume against a job description, identifies preparation gaps, researches company-specific recruitment processes, and conducts adaptive mock interviews with personalized feedback.

The goal is simple: help candidates understand where they stand, what they need to improve, and how to prepare effectively.

## Features

### Intelligent Resume Extraction

- Upload resumes in PDF format.
- Extract text directly from digital PDFs.
- OCR fallback for scanned documents.
- Support for native, scanned, and hybrid PDFs.
- File size validation with a 5 MB upload limit.

### Resume–JD Analysis

- Compare candidate skills against job requirements.
- Generate a resume–JD match score.
- Identify matching and missing skills.
- Discover missing ATS-related keywords.
- Generate a prioritized preparation plan.

The preparation plan is divided into three categories:

| Priority | Purpose                                           |
| -------- | ------------------------------------------------- |
| Lock-in  | Important topics that require focused preparation |
| Revise   | Existing skills that need revision                |
| Glance   | Topics that require a quick review                |

### Company Intelligence

- Research company-specific recruitment processes.
- Discover interview rounds and preparation topics.
- Retrieve relevant web information using Tavily.
- Combine curated knowledge with AI-generated insights.
- Provide source references and verification information.
- Cache company intelligence using MySQL to reduce repeated API calls.

### Adaptive AI Mock Interview

- Generate questions based on the candidate's resume and job description.
- Incorporate company intelligence when available.
- Choose between 5, 10, and 15 questions.
- Cover technical, project-based, behavioral, and HR questions.
- Adapt subsequent questions based on previous answers.
- Evaluate individual responses with scores and feedback.
- Provide suggested answers and improvement areas.
- Generate a final performance summary with recommended preparation topics.

### Shared Preparation Context

Resume data, job descriptions, analysis results, and company intelligence are shared across relevant pages, reducing repetitive inputs and providing a connected preparation experience.

---

## Tech Stack

<table>
  <tr>
    <td><b>Frontend</b></td>
    <td>
      <img src="https://skillicons.dev/icons?i=react,ts,tailwind,vite" alt="Frontend technologies" />
    </td>
  </tr>
  <tr>
    <td><b>Backend</b></td>
    <td>
      <img src="https://skillicons.dev/icons?i=python,fastapi" alt="Backend technologies" />
    </td>
  </tr>
  <tr>
    <td><b>Database</b></td>
    <td>
      <img src="https://skillicons.dev/icons?i=mysql" alt="MySQL" />
    </td>
  </tr>
  <tr>
    <td><b>AI and Research</b></td>
    <td>Google Gemini API, Tavily API</td>
  </tr>
  <tr>
    <td><b>Document Processing</b></td>
    <td>PyMuPDF, Tesseract OCR</td>
  </tr>
  <tr>
    <td><b>Development Tools</b></td>
    <td>
      <img src="https://skillicons.dev/icons?i=git,github,vscode,postman" alt="Development tools" />
    </td>
  </tr>
</table>

| Technology       | Responsibility                                   |
| ---------------- | ------------------------------------------------ |
| React            | Component-based user interface                   |
| TypeScript       | Type-safe frontend development                   |
| Tailwind CSS     | Responsive interface styling                     |
| Vite             | Frontend development and build tooling           |
| Axios            | HTTP communication                               |
| FastAPI          | REST API development                             |
| Pydantic         | Request and response validation                  |
| SQLAlchemy       | Database interaction                             |
| MySQL            | Company intelligence caching                     |
| Gemini 2.5 Flash | AI analysis, question generation, and evaluation |
| Tavily           | Web information retrieval                        |
| PyMuPDF          | PDF text extraction                              |
| Tesseract OCR    | Scanned document text recognition                |

---

## System Architecture

PrepPilot follows a layered client-server architecture with a modular monolithic backend.

The frontend handles user interaction and shared preparation state, while the backend manages validation, business logic, document processing, AI orchestration, and database operations.

```mermaid
flowchart TD
    U["Candidate"] <--> F

    subgraph Frontend["Presentation Layer"]
        F["React + TypeScript"]
        P["Application Pages"]
        C["React Context"]
        H["Axios API Services"]

        F --> P
        P <--> C
        P <--> H
    end

    H <-->|REST API / HTTP| R

    subgraph Backend["FastAPI Backend"]
        R["API Routers"]
        V["Pydantic Validation"]
        R --> V

        V --> RS["Resume Service"]
        V --> AS["Analysis Service"]
        V --> CS["Company Service"]
        V --> IS["Interview Service"]

        CS --> KS["Knowledge Service"]
        CS --> SS["Search Service"]
        CS <--> ORM["SQLAlchemy"]
    end

    RS --> PDF["PyMuPDF"]
    RS --> OCR["Tesseract OCR"]

    AS <--> G["Google Gemini API"]
    CS <--> G
    IS <--> G

    SS <--> T["Tavily API"]
    ORM <--> DB[("MySQL")]
```

### Architectural Principles

- Separation of concerns through independent service modules.
- Structured request and response validation.
- Reusable frontend components.
- Centralized preparation context.
- Environment-based configuration.
- Cache-aside strategy for company intelligence.
- Fallback mechanisms for document extraction.
- Context-aware AI generation.

---

## Processing Pipelines

PrepPilot consists of four major functional pipelines.

### 1. Resume Extraction Pipeline

Converts uploaded PDF documents into machine-readable text.

```mermaid
flowchart TD
    A["Upload Resume PDF"] --> B["File Validation"]
    B --> C["Native Text Extraction"]
    C --> D{"Usable text available?"}

    D -->|Yes| E["Native Text"]
    D -->|No| F["Tesseract OCR"]

    E --> G["Combine Extracted Text"]
    F --> G

    G --> H["Structured Resume Data"]
    H --> I["Shared Preparation Context"]
```

### 2. Resume–JD Analysis Pipeline

Identifies the gap between the candidate's existing skills and the target job requirements.

```mermaid
flowchart TD
    A["Extracted Resume"] --> C["Analysis Service"]
    B["Job Description"] --> C

    C --> D["Context and Prompt Construction"]
    D --> E["Gemini API"]
    E --> F["Structured Analysis Response"]

    F --> G["Match Score"]
    F --> H["Skill Gaps"]
    F --> I["ATS Keywords"]
    F --> J["Preparation Plan"]

    J --> K["Lock-in"]
    J --> L["Revise"]
    J --> M["Glance"]
```

### 3. Company Intelligence Pipeline

Uses web retrieval and AI synthesis to generate company-specific preparation insights.

```mermaid
flowchart TD
    A["Company Research Request"] --> B["Company Service"]
    B --> C{"Suitable cached report?"}

    C -->|Yes| D["Retrieve Cached Report"]
    C -->|No| E["Research Pipeline"]

    E --> F["Curated Knowledge"]
    E --> G["Tavily Web Search"]

    F --> H["Evidence and Context Construction"]
    G --> H

    H --> I["Gemini API"]
    I --> J["Structured Company Intelligence"]
    J --> K["Cache in MySQL"]

    D --> L["Company Intelligence Report"]
    K --> L
```

This module follows a web-search-based retrieval-augmented generation approach. Tavily retrieves relevant external information, while Gemini synthesizes the retrieved context into a structured report.

### 4. Adaptive Interview Pipeline

Conducts personalized mock interviews using candidate context and previous responses.

```mermaid
flowchart TD
    A["Resume"] --> D["Interview Context"]
    B["Job Description"] --> D
    C["Optional Company Intelligence"] --> D

    D --> E["Initialize Interview"]
    E --> F["Gemini Generates Question"]
    F --> G["Candidate Answers"]

    G --> H["Answer + Context + Interview History"]
    H --> I["Gemini Evaluation"]

    I --> J["Score and Feedback"]
    J --> K["Update Interview History"]

    K --> L{"Interview Completed?"}

    L -->|No| M["Adaptive Next Question"]
    M --> G

    L -->|Yes| N["Generate Performance Summary"]
    N --> O["Personalized Improvement Plan"]
```

Unlike a traditional question bank, PrepPilot dynamically generates interview questions using the candidate's profile, target role, and previous interview responses.

---

## API Reference

## Application Screenshots

### Dashboard

A central workspace for accessing placement preparation tools.

![Dashboard](docs/screenshots/dashboard.png)

### Resume–JD Analysis

Personalized skill-gap analysis, match score, ATS-related keywords, and prioritized preparation recommendations.

![Resume Analysis](docs/screenshots/resume-analysis.png)

### Company Intelligence

Company-specific recruitment insights supported by web research and AI-generated analysis.

![Company Intelligence](docs/screenshots/company-intelligence.png)

### Adaptive AI Interview

Personalized interview questions based on the candidate's resume, job description, and available company context.

![AI Interview](docs/screenshots/interview-session.png)

### Individual Answer Feedback

Answer evaluation with scores, strengths, improvement areas, and suggested responses.

![Interview Feedback](docs/screenshots/interview-feedback.png)

### Interview Performance Summary

An overall performance assessment with personalized recommendations for further preparation.

![Interview Summary](docs/screenshots/interview-summary.png)

---

The backend exposes REST APIs through FastAPI.

### System

| Method | Endpoint         | Description                 |
| ------ | ---------------- | --------------------------- |
| GET    | `/`              | API welcome message         |
| GET    | `/api/health`    | Backend health check        |
| GET    | `/api/health/db` | Database connectivity check |

### Resume

| Method | Endpoint             | Description                    |
| ------ | -------------------- | ------------------------------ |
| POST   | `/api/resume/upload` | Upload and extract resume text |

### Analysis

| Method | Endpoint        | Description                            |
| ------ | --------------- | -------------------------------------- |
| POST   | `/api/analysis` | Analyze resume against job description |

### Company Intelligence

| Method | Endpoint                | Description                                    |
| ------ | ----------------------- | ---------------------------------------------- |
| POST   | `/api/company/research` | Generate company-specific recruitment insights |

### Interview

| Method | Endpoint                 | Description                                       |
| ------ | ------------------------ | ------------------------------------------------- |
| POST   | `/api/interview/start`   | Initialize a personalized interview               |
| POST   | `/api/interview/answer`  | Evaluate an answer and generate the next question |
| POST   | `/api/interview/summary` | Generate the final performance report             |

Interactive API documentation is available when the backend is running:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

---

## Project Structure

```text
PrepPilot/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analysis.py
│   │   │   ├── company.py
│   │   │   ├── interview.py
│   │   │   └── resume.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   │   ├── analysis_service.py
│   │   │   ├── company_service.py
│   │   │   ├── interview_service.py
│   │   │   ├── knowledge_service.py
│   │   │   ├── resume_service.py
│   │   │   └── search_service.py
│   │   └── main.py
│   ├── tests/
│   ├── .env.example
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.13
- Node.js and npm
- MySQL or MariaDB
- Git
- Tesseract OCR for scanned PDF extraction
- Google Gemini API key
- Tavily API key

### 1. Clone the Repository

```bash
git clone https://github.com/K-Kathiresan/PrepPilot.git
cd PrepPilot
```

### 2. Database Setup

Start your MySQL or MariaDB server and create the database:

```sql
CREATE DATABASE preppilot_db;
```

XAMPP can be used for local database development.

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

On Linux or macOS:

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=preppilot_db
DB_USER=root
DB_PASSWORD=

GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

TAVILY_API_KEY=your_tavily_api_key_here
```

Obtain your API keys from:

- [Google AI Studio](https://aistudio.google.com/)
- [Tavily](https://tavily.com/)

Install Tesseract OCR and ensure that the English language data is available for scanned PDF processing.

Start the backend server:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### 4. Frontend Setup

Open a separate terminal and navigate to the frontend directory.

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using the frontend `.env.example` as a reference.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 5. Verify the Application

Check the backend and database health endpoints:

```text
http://127.0.0.1:8000/api/health
http://127.0.0.1:8000/api/health/db
```

Open the frontend, upload a resume, enter a job description, and begin your preparation.

---

## Development and Testing

### Frontend Production Build

```bash
npm run build
```

### Frontend Linting

```bash
npm run lint
```

The backend includes tests for company knowledge and interview functionality, along with generated PDF fixtures for document extraction testing.

---

## Current Limitations

PrepPilot is currently a functional MVP.

- AI-generated match scores are indicative assessments, not official employer ATS scores.
- Company recruitment information may vary by role, location, and hiring cycle.
- AI-generated interview feedback should be used as preparation guidance.
- Preparation context and interview sessions are currently maintained in memory.
- API availability and usage limits depend on external service providers.
- The current configuration is intended for local development.

---

## Privacy and Security

- API keys and database credentials are managed through environment variables.
- Sensitive environment files are excluded from version control.
- Example environment files are provided for configuration.
- Resume and interview content may be sent to Gemini for AI processing.
- Company research queries may be sent to Tavily.
- Users should avoid uploading unnecessary sensitive personal information.

---

## Roadmap

### Completed — MVP

- [x] Full-stack application foundation
- [x] Resume extraction with OCR fallback
- [x] Resume–JD analysis
- [x] Personalized preparation plan
- [x] Company intelligence with web research
- [x] MySQL-based company intelligence caching
- [x] Adaptive AI mock interviews
- [x] Individual answer evaluation
- [x] Interview performance summary
- [x] Shared preparation context

### Future Improvements

- [ ] Dashboard integration with preparation progress
- [ ] Improved responsive design and accessibility
- [ ] Persistent preparation and interview history
- [ ] User authentication
- [ ] Voice-based mock interviews
- [ ] Production deployment
- [ ] Improvements based on real user feedback

---

## Author

**Kathiresan K**

Computer Science and Engineering undergraduate interested in software engineering, backend development, and applied artificial intelligence.

Built PrepPilot to solve a problem I personally encountered while preparing for placements: knowing what to study, what to prioritize, and how to practice effectively.

[![GitHub](https://img.shields.io/badge/GitHub-K--Kathiresan-181717?logo=github)](https://github.com/K-Kathiresan)

---

<div align="center">

**Built with curiosity, purpose, and a commitment to continuous learning.**

PrepPilot — Your preparation. Your direction.

</div>
