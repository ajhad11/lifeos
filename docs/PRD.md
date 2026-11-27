# LifeOS — Product Requirements Document (PRD)

## 1. Product Vision
**LifeOS** ("Your entire life. One intelligent system.") is an AI-powered personal operating system that unifies task management, calendar scheduling, study planning, goal tracking, habit consistency, knowledge notes (RAG), productivity analytics, and external integrations under a conversational multi-agent interface.

## 2. Core Functional Modules
1. **AI Personal Assistant**: Natural-language command understanding, multi-turn session history, confirmation gates before destructive or schedule-altering actions, and real tool execution.
2. **Smart Task Management**: Full CRUD, categories, tags, history, List/Kanban/Calendar/Priority views, AI prioritization, and subtask breakdown.
3. **Smart Calendar & Scheduler**: Daily/Weekly/Monthly/Agenda views, event conflict detection, and free-slot scheduling without silently overwriting commitments.
4. **AI Study Planner**: Subject/chapter/exam management and realistic timetable generation respecting available hours and breaks.
5. **Goal Management**: Categorized goals, milestones, progress calculation, and AI action plans.
6. **Habit Tracker**: Daily check-ins, frequency targets, streaks, and encouraging feedback.
7. **AI Notes Manager**: Rich-text notes, tags, pinning/archiving, and pgvector-backed Retrieval-Augmented Generation (RAG) with source citations.
8. **Productivity Analytics**: Computed metrics from real user activity logs across tasks, study hours, goals, and habits.

## 3. Execution Roadmap
- **Phase 1 (Completed)**: Monorepo scaffolding, React + Vite + Tailwind CSS design system, FastAPI + SQLAlchemy + Alembic foundation, PostgreSQL & Docker Compose configuration, and documentation baseline.
- **Phase 2**: Public landing page, Auth UI, and full module UI views.
- **Phase 3–4**: Complete PostgreSQL models, migrations, JWT authentication, and live CRUD integration.
- **Phase 5–7**: Configurable AI provider (Gemini default / OpenAI option), pgvector RAG, LifeOS MCP Server, and LangGraph multi-agent orchestration.
- **Phase 8–9**: Notifications, progressive OAuth integrations, comprehensive test suite, and deployment hardening.
