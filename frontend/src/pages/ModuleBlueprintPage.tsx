import { Link } from "react-router-dom";
import { ArrowLeft, Layers } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ModuleBlueprintPageProps {
  title: string;
  phase: string;
  summary: string;
  apiPrefix?: string;
}

export function ModuleBlueprintPage({
  title,
  phase,
  summary,
  apiPrefix,
}: ModuleBlueprintPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={summary}
        badge={<Badge variant="secondary">{phase}</Badge>}
        actions={
          <Link to="/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Workspace
            </Button>
          </Link>
        }
      />

      <EmptyState
        icon={Layers}
        title={`${title} is scheduled for ${phase}`}
        description="In Phase 1, the navigation shell, design tokens, and routing contracts are verified. Full UI views, PostgreSQL persistence, and AI/MCP integrations for this module will be built in the upcoming phase."
        action={
          <Link to="/dashboard">
            <Button>Return to System Dashboard</Button>
          </Link>
        }
      />

      {apiPrefix && (
        <Card>
          <CardHeader>
            <CardTitle>Target API Contract</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-secondary-foreground">
            Planned backend endpoint prefix:{" "}
            <code className="rounded bg-elevated px-2 py-0.5 text-xs text-primary">
              {apiPrefix}
            </code>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
