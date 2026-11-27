import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/services/api";
import type { HealthResponse } from "@/types/system";

export function useHealthCheck() {
  return useQuery({
    queryKey: ["system-health"],
    queryFn: () => apiRequest<HealthResponse>("/api/health"),
    retry: 1,
    refetchInterval: 30000,
  });
}
