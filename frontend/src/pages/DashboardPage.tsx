import { Link } from "react-router-dom";
import {
  Activity,
  Bot,
  Database,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ErrorBanner } from "@/components/common/ErrorBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { StatCard } from "@/components/common/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useTheme } from "@/context/ThemeContext";
import { useHealthCheck } from "@/hooks/useHealthCheck";
import { APP_NAV_ITEMS } from "@/utils/navigation";

function getBadgeVariant(status?: string) {
  if (status === "healthy" || status === "ok") return "success" as const;
  if (status === "degraded") return "warning" as const;
  return "danger" as const;
}

export function DashboardPage() {
  const { theme, toggleTheme } = useTheme();
  const { data, isLoading, isError, error, refetch, isFetching } = useHealthCheck();

  return (
    <div className="space-y-8">
      <PageHeader
        title="LifeOS Workspace"
        description="Phase 1 foundation console: live backend connectivity, PostgreSQL & pgvector readiness, AI provider configuration, and design system modules."
        badge={<Badge variant="primary">Phase 1 Active</Badge>}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              Theme: {theme === "dark" ? "Dark" : "Light"}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} />
              Check Health
            </Button>
          </>
        }
      />

      {isError && (
        <ErrorBanner
          title="FastAPI Backend Unreachable"
          message={
            error instanceof Error
              ? error.message
              : "Start the FastAPI backend on port 8000 to verify live API and PostgreSQL readiness."
          }
          onRetry={() => refetch()}
        />
      )}

      {/* System Health Cards */}
      <section aria-label="System Readiness Metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="FastAPI Service"
          value={isLoading ? "..." : data ? data.status.toUpperCase() : "OFFLINE"}
          hint={data ? `${data.app_name} v${data.version} (${data.environment})` : "Awaiting /api/health"}
          icon={Server}
          accent="primary"
          loading={isLoading}
        />
        <StatCard
          label="PostgreSQL"
          value={
            isLoading
              ? "..."
              : data?.services.database.status === "healthy"
                ? "Connected"
                : "Needs Setup"
          }
          hint={data?.services.database.detail || "Configure DATABASE_URL in backend/.env"}
          icon={Database}
          accent={data?.services.database.status === "healthy" ? "success" : "warning"}
          loading={isLoading}
        />
        <StatCard
          label="pgvector / RAG"
          value={
            isLoading
              ? "..."
              : data?.services.pgvector.status === "healthy"
                ? "Enabled"
                : "Standby"
          }
          hint={data?.services.pgvector.detail || "Required in Phase 5 for note embeddings"}
          icon={Activity}
          accent="secondary"
          loading={isLoading}
        />
        <StatCard
          label="Default AI Provider"
          value={isLoading ? "..." : (data?.services.ai_provider.provider || "gemini").toUpperCase()}
          hint={
            data
              ? `${data.services.ai_provider.model} • ${
                  data.services.ai_provider.configured ? "API key set" : "API key pending"
                }`
              : "Configurable Gemini / OpenAI adapter"
          }
          icon={Bot}
          accent="primary"
          loading={isLoading}
        />
      </section>

      {/* Detailed Readiness Panel + Design Tokens */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle>Module Roadmap &amp; Architecture</CardTitle>
                <CardDescription>
                  Every sidebar route is wired and ready for phased backend &amp; UI implementation.
                </CardDescription>
              </div>
              <Badge variant="outline">11 Modules</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              {APP_NAV_ITEMS.filter((item) => item.path !== "/dashboard").map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-elevated/50 p-3.5 transition-all hover:border-primary/40 hover:bg-elevated"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.label}
                        </span>
                        <Badge variant="outline" className="text-[10px]">
                          {item.phase}
                        </Badge>
                      </div>
                      <p className="line-clamp-2 text-xs text-secondary-foreground">
                        {item.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Live Telemetry Inspector */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-secondary" />
              <CardTitle>Environment Telemetry</CardTitle>
            </div>
            <CardDescription>Live response from GET /api/health</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : data ? (
              <div className="space-y-3 text-sm">
                {(
                  [
                    ["API Server", data.services.api],
                    ["PostgreSQL", data.services.database],
                    ["pgvector", data.services.pgvector],
                    ["Redis Cache", data.services.redis],
                  ] as const
                ).map(([label, svc]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-lg border border-border bg-elevated/40 px-3 py-2.5"
                  >
                    <div>
                      <p className="font-medium text-foreground">{label}</p>
                      {svc.detail && (
                        <p className="text-xs text-muted-foreground max-w-[190px] truncate">
                          {svc.detail}
                        </p>
                      )}
                    </div>
                    <Badge variant={getBadgeVariant(svc.status)}>{svc.status}</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-secondary-foreground">
                Backend telemetry unavailable. Ensure uvicorn is running on port 8000.
              </p>
            )}

            <div className="rounded-xl border border-border bg-primary-soft/50 p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Design System Tokens Active
              </div>
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-md bg-background border border-border" title="Main Background" />
                <span className="h-5 w-5 rounded-md bg-sidebar border border-border" title="Sidebar" />
                <span className="h-5 w-5 rounded-md bg-card border border-border" title="Card" />
                <span className="h-5 w-5 rounded-md bg-primary" title="Primary Accent" />
                <span className="h-5 w-5 rounded-md bg-secondary" title="Secondary Accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
