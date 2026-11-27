from collections.abc import Generator
import logging

from sqlalchemy import create_engine, text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import get_settings

logger = logging.getLogger(__name__)
settings = get_settings()

engine = create_engine(
    settings.database_url,
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10,
    echo=False,
)

SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)


def get_db() -> Generator[Session, None, None]:
    """Provide a scoped SQLAlchemy session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def check_database_health() -> tuple[str, str]:
    """Check PostgreSQL connectivity without raising or leaking credentials."""
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return "healthy", f"PostgreSQL connected ({settings.postgres_host}:{settings.postgres_port}/{settings.postgres_db})"
    except SQLAlchemyError as exc:
        logger.debug("Database health check failed: %s", exc.__class__.__name__)
        return (
            "unavailable",
            f"Cannot connect to {settings.postgres_host}:{settings.postgres_port}/{settings.postgres_db} — verify PostgreSQL credentials and database existence in backend/.env",
        )


def check_pgvector_health() -> tuple[str, str]:
    """Check whether the pgvector extension is installed on the target PostgreSQL database."""
    if not settings.pgvector_enabled:
        return (
            "degraded",
            "Disabled in config (PGVECTOR_ENABLED=false); ready for Phase 5 Docker pgvector or local extension setup",
        )
    try:
        with engine.connect() as conn:
            result = conn.execute(
                text("SELECT extversion FROM pg_extension WHERE extname = 'vector'")
            ).scalar_one_or_none()
        if result:
            return "healthy", f"pgvector v{result} active"
        return "degraded", "pgvector extension not installed in current database"
    except SQLAlchemyError:
        return "unavailable", "PostgreSQL connection unavailable for pgvector check"
