from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint() -> None:
    response = client.get("/")
    assert response.status_code == 200
    payload = response.json()
    assert payload["name"] == "LifeOS API"
    assert payload["docs"] == "/docs"
    assert payload["health"] == "/api/health"


def test_health_endpoint_structure_and_security_headers() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.headers.get("X-Content-Type-Options") == "nosniff"
    assert response.headers.get("X-Frame-Options") == "DENY"
    assert response.headers.get("X-Request-ID")

    payload = response.json()
    assert payload["status"] in {"ok", "degraded"}
    assert payload["services"]["api"]["status"] == "healthy"
    assert payload["services"]["ai_provider"]["provider"] in {"gemini", "openai"}


def test_system_info_endpoint() -> None:
    response = client.get("/api/system/info")
    assert response.status_code == 200
    payload = response.json()
    assert "tasks" in payload["modules"]
    assert "mcp" in payload["modules"]
    assert payload["mcp_server_name"] == "LifeOS MCP Server"
