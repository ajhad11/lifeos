# LifeOS — AI Life Management Agent

> **Your entire life. One intelligent system.**

LifeOS is a full-stack personal productivity operating system built with React, TypeScript, Tailwind CSS, FastAPI, PostgreSQL (`pgvector`), configurable AI providers (Google Gemini default / OpenAI), LangGraph multi-agent orchestration, and the official Python MCP SDK.

---

## Current Status: Phase 1 (Foundation & Design System)

Phase 1 delivers:
- Complete monorepo folder structure (`frontend/`, `backend/`, `docs/`, `docker-compose.yml`).
- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 design system (`#0B1020` / `#11182B` / `#151E33` / `#7567F8` / `#35B9D8` dark palette and `#F7F8FC` / `#FFFFFF` / `#6558E8` light palette), `Inter` + `Plus Jakarta Sans` typography, reusable UI primitives, collapsible sidebar layout, top bar, landing page, and live `/api/health` workspace dashboard.
- **Backend**: Python 3.11 + FastAPI + SQLAlchemy 2 + Alembic + Pydantic Settings configuration, security headers middleware, configurable AI provider metadata, and automated pytest smoke tests.
- **Database & Containers**: Local PostgreSQL 18 configuration + `docker-compose.yml` (`pgvector/pgvector:pg16`, Redis, backend, frontend).

---

## Project Folder Structure

```text
lifeos/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/             # Reusable shadcn-style UI primitives
│   │   │   ├── common/         # BrandLogo, StatCard, PageHeader, EmptyState, ErrorBanner, ThemeToggle
│   │   │   ├── dashboard/
│   │   │   ├── tasks/
│   │   │   ├── calendar/
│   │   │   ├── assistant/
│   │   │   └── charts/
│   │   ├── context/            # ThemeContext (Dark/Light design tokens)
│   │   ├── hooks/              # TanStack Query hooks (useHealthCheck)
│   │   ├── layouts/            # AppLayout (collapsible sidebar + top bar)
│   │   ├── lib/                # Utility helpers (cn)
│   │   ├── pages/              # LandingPage, DashboardPage, ModuleBlueprintPage
│   │   ├── services/           # Typed REST API client
│   │   ├── types/              # TypeScript domain & system types
│   │   ├── utils/              # Navigation config & constants
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── app/
│   │   ├── api/                # Central api_router + routers/health.py
│   │   ├── agents/             # Multi-agent system (Phase 7)
│   │   ├── core/               # Settings & logging
│   │   ├── database/           # SQLAlchemy Base, mixins, engine & health checks
│   │   ├── mcp/                # LifeOS MCP server (Phase 6)
│   │   ├── middleware/         # SecurityHeadersMiddleware
│   │   ├── models/             # SQLAlchemy ORM models (Phase 3)
│   │   ├── schemas/            # Pydantic request/response schemas
│   │   ├── services/           # AI provider descriptor & domain services
│   │   └── main.py             # FastAPI entry point
│   ├── migrations/             # Alembic configuration & init-pgvector.sql
│   ├── tests/                  # pytest test suite
│   ├── .env.example
│   ├── alembic.ini
│   ├── Dockerfile
│   ├── pytest.ini
│   └── requirements.txt
├── docs/
│   ├── PRD.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DOCUMENTATION.md
│   └── MCP_DOCUMENTATION.md
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Local Development Setup

### Prerequisites
- **Node.js** 20+ & **npm**
- **Python** 3.11 (`backend/.venv` uses Python 3.11.9)
- **PostgreSQL** 16/18 running locally on port `5432` (or Docker Desktop for `docker compose`)

### 1. Configure Environment Variables
1. Copy `backend/.env.example` to `backend/.env` (already seeded for local dev) and set your PostgreSQL password and database name (`lifeos`):
   ```env
   DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/lifeos
   AI_PROVIDER=gemini
   GEMINI_API_KEY=your-gemini-api-key
   ```
2. Create the PostgreSQL database (using `psql` or pgAdmin):
   ```sql
   CREATE DATABASE lifeos;
   ```
   > **Note on `pgvector`**: Local Windows PostgreSQL 18 works immediately for Phase 1–4 relational persistence (`PGVECTOR_ENABLED=false`). When ready for Phase 5 RAG embeddings, either install the `pgvector` Windows extension for PostgreSQL 18 or run the included `docker-compose.yml` (`pgvector/pgvector:pg16`).

3. Copy `frontend/.env.example` to `frontend/.env` (already seeded for `http://localhost:8000`).

### 2. Run Backend (FastAPI)
```powershell
cd backend
.\.venv\Scripts\uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
- API Root: `http://127.0.0.1:8000/`
- Health Check: `http://127.0.0.1:8000/api/health`
- Swagger Docs: `http://127.0.0.1:8000/docs`

Run backend tests:
```powershell
cd backend
.\.venv\Scripts\pytest
```

### 3. Run Frontend (React + Vite)
```powershell
cd frontend
npm run dev
```
- Frontend App: `http://localhost:5173`

### 4. Run with Docker Compose (Optional Full Stack + pgvector + Redis)
```bash
docker compose up --build
```
