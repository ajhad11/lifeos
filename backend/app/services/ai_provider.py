from dataclasses import dataclass

from app.core.config import Settings, get_settings


@dataclass(frozen=True)
class AIProviderDescriptor:
    """Describes the configured AI provider without exposing secret API keys."""

    provider: str
    chat_model: str
    embedding_model: str
    configured: bool


def get_active_ai_provider(settings: Settings | None = None) -> AIProviderDescriptor:
    """Return metadata for the currently selected AI provider (Gemini or OpenAI)."""
    cfg = settings or get_settings()
    if cfg.ai_provider == "openai":
        return AIProviderDescriptor(
            provider="openai",
            chat_model=cfg.openai_model,
            embedding_model=cfg.openai_embedding_model,
            configured=bool(cfg.openai_api_key.strip()),
        )
    return AIProviderDescriptor(
        provider="gemini",
        chat_model=cfg.gemini_model,
        embedding_model=cfg.gemini_embedding_model,
        configured=bool(cfg.gemini_api_key.strip()),
    )
