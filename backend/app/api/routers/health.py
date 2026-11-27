from datetime import datetime, timezone

from fastapi import APIRouter

from app.core.config import get_settings
from app.database.session import check_database_health, check_pgvector_health
from app.schemas.health import (
    AIProviderStatus,
    HealthResponse,
    ServiceHealth,
    ServicesHealthMap,
    SystemInfoResponse,
)
from app.services.ai_provider import get_active_ai_provider

router = APIRouter(tags=["System & Health"])


def _check_redis_health() -> ServiceHealth:
    settings = get_settings()
    if not settings.redis_enabled:
        return ServiceHealth(
            status="degraded",
            detail="Optional in local development (REDIS_ENABLED=false)",
        )
    try:
        import redis

        client = redis.Redis.from_url(settings.redis_url, socket_connect_timeout=1)
        client.ping()
        return ServiceHealth(status="healthy", detail="Redis ping succeeded")
    except Exception:
        return ServiceHealth(status="unavailable", detail="Redis unreachable")


@router.get("/health", response_model=HealthResponse, summary="Check system health")
def health_check() -> HealthResponse:
    """Report live API, PostgreSQL, pgvector, Redis, and AI provider readiness."""
    settings = get_settings()
    db_status, db_detail = check_database_health()
    vec_status, vec_detail = check_pgvector_health()
    redis_health = _check_redis_health()
    ai_desc = get_active_ai_provider(settings)

    overall_status = "ok" if db_status == "healthy" else "degraded"

    return HealthResponse(
        status=overall_status,
        app_name=settings.app_name,
        environment=settings.app_env,
        version=settings.app_version,
        timestamp=datetime.now(timezone.utc).isoformat(),
        services=ServicesHealthMap(
            api=ServiceHealth(status="healthy", detail="FastAPI service running"),
            database=ServiceHealth(status=db_status, detail=db_detail),
            pgvector=ServiceHealth(status=vec_status, detail=vec_detail),
            redis=redis_health,
            ai_provider=AIProviderStatus(
                provider=ai_desc.provider,
                model=ai_desc.chat_model,
                configured=ai_desc.configured,
            ),
        ),
    )


@router.get("/system/info", response_model=SystemInfoResponse, summary="Get system capabilities")
def system_info() -> SystemInfoResponse:
    """Return non-sensitive metadata about LifeOS architecture and planned modules."""
    settings = get_settings()
    ai_desc = get_active_ai_provider(settings)
    return SystemInfoResponse(
        app_name=settings.app_name,
        version=settings.app_version,
        phase="Phase 1 - Foundation",
        ai_provider=ai_desc.provider,
        active_model=ai_desc.chat_model,
        mcp_server_name=settings.mcp_server_name,
        modules=[
            "auth",
            "tasks",
            "events",
            "study",
            "goals",
            "habits",
            "notes",
            "ai",
            "analytics",
            "notifications",
            "integrations",
            "mcp",
        ],
    )
