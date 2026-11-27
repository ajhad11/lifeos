# LifeOS — API Documentation

Interactive Swagger UI is served at `/docs` and OpenAPI JSON at `/openapi.json` when the FastAPI server is running.

## Phase 1 Active Endpoints
- `GET /` — API root metadata and documentation links.
- `GET /api/health` — Live health status for FastAPI, PostgreSQL, pgvector, Redis, and active AI provider.
- `GET /api/system/info` — Non-sensitive system capabilities and module roster.

## Planned REST Routers (Phases 3–8)
- **Auth**: `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`
- **Tasks**: `/api/tasks`, `/api/tasks/{id}`
- **Calendar**: `/api/events`, `/api/events/{id}`
- **Study**: `/api/study/subjects`, `/api/study/sessions`
- **Goals**: `/api/goals`, `/api/goals/{id}`
- **Habits**: `/api/habits`, `/api/habits/{id}/check-in`
- **Notes**: `/api/notes`, `/api/notes/{id}`
- **AI**: `/api/ai/chat`, `/api/ai/history`, `/api/ai/plan-day`, `/api/ai/study-plan`
- **Analytics**: `/api/analytics/overview`, `/api/analytics/weekly`, `/api/analytics/monthly`
