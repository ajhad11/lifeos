# LifeOS — System Architecture

## High-Level Architecture

```
+-------------------------------------------------------------------+
|                   Frontend (React + TypeScript + Vite)             |
|  Tailwind CSS v4 Design Tokens | TanStack Query | React Router    |
+---------------------------------+---------------------------------+
                                  | REST / WebSockets (JSON)
                                  v
+-------------------------------------------------------------------+
|                  Backend API (Python 3.11 + FastAPI)               |
|  Security Headers & JWT Middleware | Modular Routers | Pydantic   |
+----------------+----------------------------------+---------------+
                 |                                  |
                 v                                  v
+--------------------------------+   +------------------------------+
|  Multi-Agent AI (LangGraph)    |   |  LifeOS MCP Server (Python)  |
|  Orchestrator + 6 Specialists  |-->|  Authenticated Tool Protocol |
+----------------+---------------+   +--------------+---------------+
                 |                                  |
                 v                                  v
+-------------------------------------------------------------------+
|               PostgreSQL 18 / 16 + pgvector + Redis               |
|   Relational Persistence | Vector Embeddings | Caching / Jobs     |
+-------------------------------------------------------------------+
```

## Key Architectural Principles
- **Configurable AI Provider (`backend/app/services/ai_provider.py`)**: Switches cleanly between Google Gemini (`AI_PROVIDER=gemini`, default) and OpenAI (`AI_PROVIDER=openai`) via `.env`.
- **Per-User Data Isolation**: All relational and vector queries filter strictly by authenticated `user_id`.
- **Safe Graceful Degradation**: In local development without Redis (`REDIS_ENABLED=false`) or before `pgvector` is enabled (`PGVECTOR_ENABLED=false`), the API exposes accurate status via `GET /api/health` without fabricating health checks.
