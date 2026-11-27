export interface ServiceHealth {
  status: "healthy" | "degraded" | "unavailable";
  detail?: string;
}

export interface HealthResponse {
  status: "ok" | "degraded";
  app_name: string;
  environment: string;
  version: string;
  timestamp: string;
  services: {
    api: ServiceHealth;
    database: ServiceHealth;
    pgvector: ServiceHealth;
    redis: ServiceHealth;
    ai_provider: {
      provider: string;
      model: string;
      configured: boolean;
    };
  };
}
