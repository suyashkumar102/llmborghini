# Resume Intelligence API

Production-ready FastAPI backend for the AI-powered resume intelligence extraction system.

---

## 📁 File Structure

```
resume-intel-api/
├── main.py                        # Entry point — uvicorn launcher
├── app.py                         # App factory — wires middleware, routes, handlers
├── config.py                      # Pydantic-settings config (reads .env)
├── requirements.txt
├── .env.example                   # Copy to .env and fill in values
├── .gitignore
│
├── routes/
│   ├── __init__.py
│   ├── generate.py                # POST /generate
│   └── health.py                  # GET  /health
│
├── services/
│   ├── __init__.py
│   ├── resume_service.py          # Orchestrator — routes to mock or OpenAI
│   ├── mock_service.py            # Deterministic placeholder (USE_AI=false)
│   └── openai_service.py          # Real OpenAI call   (USE_AI=true)
│
├── schemas/
│   ├── __init__.py
│   ├── request.py                 # GenerateRequest + ProjectItem (Pydantic v2)
│   └── response.py                # GenerateResponse (typed contract)
│
├── prompts/
│   ├── __init__.py
│   └── resume_prompt.py           # System prompt + user prompt builder
│
└── utils/
    ├── __init__.py
    ├── logger.py                  # Structured logging setup
    └── error_handlers.py          # Global exception handlers
```

---

## ⚡ Quick Start

### 1. Clone / enter the directory
```bash
cd resume-intel-api
```

### 2. Create a virtual environment
```bash
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure environment
```bash
cp .env.example .env
# Edit .env — at minimum set ALLOWED_ORIGINS to match your frontend URL
```

### 5. Start the server
```bash
python main.py
# or
uvicorn app:app --reload --port 8000
```

Server runs at **http://localhost:8000**

---

## 🔌 API Reference

### `POST /generate`
Accepts project details and work experience, returns structured resume content.

**Request**
```json
{
  "projects": [
    {
      "project_name": "Distributed Cache System",
      "project_description": "Built a Redis-backed cache reducing DB latency by 60%.",
      "tech_stack": "Node.js, Redis, PostgreSQL, Docker"
    }
  ],
  "work_experience": "Software Engineering Intern at Acme Corp (Jun–Aug 2024)..."
}
```

**Response**
```json
{
  "status": "success",
  "source": "mock",
  "projects": [
    {
      "project_name": "Distributed Cache System",
      "summary": "Built Distributed Cache System using Node.js to solve a real-world engineering problem",
      "bullet_points": ["..."],
      "technologies": ["Node.js", "Redis", "PostgreSQL", "Docker"],
      "impact_score": 7,
      "suggested_title": "Distributed Cache System"
    }
  ],
  "experience": { ... },
  "metadata": {
    "seniority_level": "Junior",
    "primary_domain": "Full-Stack",
    "top_skills": [...],
    "resume_score": 62,
    "improvement_tips": [...]
  }
}
```

### `GET /health`
```json
{ "status": "ok", "app": "Resume Intelligence API", "version": "1.0.0", "ai_enabled": false }
```

### Interactive docs
- Swagger UI → http://localhost:8000/docs
- ReDoc      → http://localhost:8000/redoc

---

## 🤖 Enabling OpenAI

1. Set your key in `.env`:
   ```
   OPENAI_API_KEY=sk-your-real-key-here
   USE_AI=true
   ```
2. Restart the server — `ResumeService` automatically routes to `OpenAIService`.

The response field `"source"` will change from `"mock"` → `"openai"`.

---

## 🏗 Architecture Notes

| Layer | File | Responsibility |
|---|---|---|
| Entry | `main.py` | Uvicorn launcher |
| App | `app.py` | Factory, middleware, router registration |
| Config | `config.py` | Env vars via pydantic-settings |
| Routes | `routes/` | HTTP boundary — validates in, serialises out |
| Services | `services/` | Business logic, AI calls |
| Schemas | `schemas/` | Pydantic request/response models |
| Prompts | `prompts/` | LLM prompt construction |
| Utils | `utils/` | Logging, error handlers |

Adding a new provider (Anthropic, Gemini) = add a service class + one `elif` in `ResumeService`.
