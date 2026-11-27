# LifeOS — MCP Server Documentation

## Overview
`LifeOS MCP Server` (implemented in Phase 6 using the official Python MCP SDK) exposes authenticated productivity tools and resources to the LangGraph Multi-Agent system and compliant MCP clients.

## Planned Tool Groups
- **Tasks**: `create_task`, `get_tasks`, `update_task`, `complete_task`, `delete_task`
- **Calendar**: `create_event`, `get_events`, `update_event`, `delete_event`
- **Study**: `create_subject`, `get_subjects`, `create_study_session`, `get_study_sessions`, `update_study_progress`
- **Goals**: `create_goal`, `get_goals`, `update_goal_progress`
- **Notes**: `create_note`, `search_notes`, `summarize_note`
- **Analytics**: `get_productivity_report`, `get_task_statistics`, `get_study_statistics`

## Security Rules
- Every tool request requires authenticated user context (`user_id` ownership enforcement).
- All tool arguments are strictly schema-validated before DB queries.
- Destructive operations (`delete_task`, `delete_event`, schedule overwrites) require explicit user confirmation.
- Tool executions are recorded in `tool_execution_logs`.
