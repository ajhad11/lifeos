# LifeOS — Database Schema Specification

## Conventions
- **Engine**: PostgreSQL (UUID primary keys via `UUIDPrimaryKeyMixin`, UTC timestamps via `TimestampMixin`).
- **Migrations**: Managed with Alembic (`backend/migrations/`).
- **Vector Store**: `pgvector` (`note_embeddings` table, enabled when `PGVECTOR_ENABLED=true` or via Docker `pgvector/pgvector:pg16`).

## Planned Domain Tables (Implemented in Phase 3)
1. **User Management**: `users`, `user_preferences`, `user_integrations`
2. **Task Management**: `tasks`, `task_categories`, `task_tags`, `task_history`
3. **Scheduling**: `events`, `reminders`
4. **Study Planning**: `subjects`, `study_topics`, `study_sessions`
5. **Goals**: `goals`, `goal_milestones`
6. **Habits**: `habits`, `habit_logs`
7. **Notes & RAG**: `notes`, `note_categories`, `note_embeddings`
8. **AI & MCP Auditing**: `chat_sessions`, `chat_messages`, `agent_execution_logs`, `tool_execution_logs`
