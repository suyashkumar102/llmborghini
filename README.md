# PromptX – Round 1: Resume Intelligence Extraction

PromptX Round 1 is an AI-powered Resume Intelligence Extraction System designed for a college-level Prompt Engineering and AI Engineering competition.

The system transforms raw project descriptions and work experience into:
- ATS-optimized Career Objectives
- Structured Technical Skills
- Enhanced Resume Intelligence Data

This repository demonstrates a production-style AI architecture using:
- React Frontend
- FastAPI Backend
- LLM Integration Layer
- Prompt Engineering Pipeline
- Structured JSON Output System


# Event Context
This project was developed as part of a multi-round AI Engineering competition.

## Round 1 – Resume Intelligence Extraction

Participants are expected to:

- Clone the repository
- Understand the architecture
- Work with frontend and backend pipelines
- Engineer prompts
- Optimize AI-generated outputs

The system accepts:

- Project descriptions
- Technology stacks
- Work experience

The AI processes these inputs and generates:

- Career Objective
- Technical Skills
- Enhanced Resume Intelligence Data


# Core Idea

This repository follows a production-style AI pipeline:

Frontend Input
    ↓
Backend Processing
    ↓
Prompt Engineering Layer
    ↓
LLM Inference
    ↓
Structured JSON Response
    ↓
Frontend Rendering


Instead of directly generating resumes in a single prompt, the system first creates structured intelligence data.

# Tech Stack

## Frontend
- React
- Vite
- JavaScript
- CSS
## Backend
- Python
- FastAPI
- Pydantic
- Uvicorn
## AI Layer
- Groq API
- LLM Prompt Engineering
- Structured JSON Generation


# Project Structure

PromptX-Round1/
│
├── backend/
│   ├── prompts/
│   │   └── resume_prompt.py
│   │
│   ├── routes/
│   │   ├── generate.py
│   │   └── health.py
│   │
│   ├── schemas/
│   │   ├── request.py
│   │   └── response.py
│   │
│   ├── services/
│   │   ├── openai_service.py
│   │   ├── mock_service.py
│   │   └── resume_service.py
│   │
│   ├── config.py
│   ├── app.py
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeForm.jsx
│   │   │   └── ResponseDisplay.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md



#####  IMPORTANT  #####

# Installation

## Clone Repository

git clone <your-repository-url>
cd PromptX-Round1


# Backend Setup
## Navigate to Backend

cd backend


## Create Virtual Environment
### Windows

python -m venv venv


## Activate Virtual Environment
### Windows

venv\Scripts\activate


## Install Dependencies

pip install -r requirements.txt


## Install Groq SDK

pip install groq


# Environment Variables

Create a '.env' file inside the backend folder with the following contents and paste your API key.
---

APP_NAME="Resume Intelligence API"
APP_VERSION="1.0.0"
DEBUG=false
HOST=0.0.0.0
PORT=8000

ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
GROQ_MAX_TOKENS=2048
GROQ_TEMPERATURE=0.4

USE_AI=true

---


# Run Backend

uvicorn app:app --reload


Backend runs on:

http://127.0.0.1:8000


# Frontend Setup
## Navigate to Frontend

cd frontend


## Install Dependencies

npm install

## Install tailwindcss

npm install -D tailwindcss @tailwindcss/vite


## Run Frontend

npm run dev


Frontend runs on:

http://localhost:5173


# API Endpoint

## Generate Resume Intelligence

### Endpoint

POST /generate


### Sample Request

{
  "projects": [
    {
      "project_name": "AI Resume Analyzer",
      "project_description": "Built an AI-powered resume analysis system using NLP and FastAPI.",
      "tech_stack": "Python, FastAPI, React"
    }
  ],
  "work_experience": "Internship involving backend API integration and cloud deployment."
}

### Sample Response

{
  "status": "success",
  "source": "groq",
  "career_objective": "To leverage expertise in AI, backend engineering, and scalable software systems to build impactful applications.",
  "technical_skills": [
    "Python",
    "FastAPI",
    "React",
    "API Integration",
    "Cloud Deployment"
  ]
}


# Educational Value

This repository demonstrates:

- Prompt Engineering
- AI Orchestration
- Structured JSON Generation
- Backend API Development
- Frontend Integration
- Schema Validation
- Production-style AI Architecture
- Prompt Chaining Concepts


# Learning Outcomes

Participants gain exposure to:

- AI Engineering
- Prompt Chaining
- Resume Intelligence Systems
- Full Stack AI Applications
- Backend Architecture
- Structured LLM Outputs
- ATS Optimization Concepts
- API Integration


# License

This project is intended for educational and event purposes.
