from typing import Literal

from pydantic import BaseModel


class ServiceHealth(BaseModel):
    status: Literal["healthy", "degraded", "unavailable"]
    detail: str | None = None


class AIProviderStatus(BaseModel):
    provider: str
    model: str
    configured: bool


class ServicesHealthMap(BaseModel):
    api: ServiceHealth
    database: ServiceHealth
    pgvector: ServiceHealth
    redis: ServiceHealth
    ai_provider: AIProviderStatus


class HealthResponse(BaseModel):
    status: Literal["ok", "degraded"]
    app_name: str
    environment: str
    version: str
    timestamp: str
    services: ServicesHealthMap


class SystemInfoResponse(BaseModel):
    app_name: str
    version: str
    phase: str
    ai_provider: str
    active_model: str
    mcp_server_name: str
    modules: list[str]
