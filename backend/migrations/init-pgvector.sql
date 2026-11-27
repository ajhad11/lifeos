-- Enables pgvector extension when running with PostgreSQL + pgvector (e.g., Docker Compose)
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
