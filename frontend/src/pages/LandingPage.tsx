import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Cpu,
  Layers,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CORE_MODULES = [
  {
    icon: CheckSquare,
    title: "Smart Task Management",
    description:
      "Organize priorities across List, Kanban, Calendar, and Priority views with deadline intelligence.",
  },
  {
    icon: CalendarDays,
    title: "Intelligent Scheduling",
    description:
      "Detect overlapping commitments, surface free time blocks, and schedule study or deep work.",
  },
  {
    icon: Bot,
    title: "Multi-Agent AI Assistant",
    description:
      "Orchestrated specialized agents powered by LangGraph and real MCP tools with confirmation gates.",
  },
  {
    icon: NotebookPen,
    title: "AI Notes & RAG Knowledge",
    description:
      "Semantic vector search with pgvector to query notes, extract action items, and cite sources.",
  },
  {
    icon: Target,
    title: "Goals & Habit Tracking",
    description:
      "Break ambitious milestones into daily check-ins with non-judgmental consistency insights.",
  },
  {
    icon: ShieldCheck,
    title: "Private & MCP-Native",
    description:
      "Strict per-user data isolation, JWT security, and authenticated Model Context Protocol tools.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Speak Naturally",
    detail:
      "Tell LifeOS what you need — from organizing an exam study plan to triaging this week's deadlines.",
  },
  {
    step: "02",
    title: "Specialized Agents Coordinate",
    detail:
      "The LangGraph orchestrator selects Task, Schedule, Study, Goal, Notes, or Analytics agents as needed.",
  },
  {
    step: "03",
    title: "Verified MCP Execution",
    detail:
      "Tools run with user-level authorization against PostgreSQL and return confirmed updates.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Public Top Nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <BrandLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-secondary-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#workflow" className="hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#architecture" className="hover:text-foreground transition-colors">
              Architecture
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm">
                Open Workspace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(117,103,248,0.16),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 relative">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge variant="primary" className="px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              Your entire life. One intelligent system.
            </Badge>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              Take Control of Your Day with{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                LifeOS
              </span>
            </h1>
            <p className="text-base text-secondary-foreground sm:text-xl">
              Your intelligent personal assistant for tasks, learning, goals and productivity.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link to="/dashboard">
                <Button size="lg">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="outline" size="lg">
                  Explore Features
                </Button>
              </a>
            </div>
          </div>

          {/* Interactive Example Preview Card */}
          <Card className="mx-auto mt-14 max-w-4xl border-border-strong bg-card/90 backdrop-blur-sm">
            <CardContent className="p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-2 md:items-center">
                <div className="space-y-3">
                  <Badge variant="secondary">Natural-Language Command</Badge>
                  <p className="rounded-xl border border-border bg-elevated p-4 text-sm italic text-foreground">
                    &ldquo;I have five subjects and my examination starts next month. Create a
                    realistic study plan.&rdquo;
                  </p>
                  <p className="text-xs text-secondary-foreground">
                    LifeOS identifies subjects &amp; exam dates, checks your calendar availability,
                    proposes a balanced timetable with breaks, and schedules approved sessions.
                  </p>
                </div>
                <div className="space-y-2.5 rounded-xl border border-border bg-background/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Coordinated Execution Flow
                  </p>
                  {[
                    "Analyze calendar availability & working hours",
                    "Allocate subject difficulty & revision blocks",
                    "Request confirmation before committing sessions",
                    "Sync approved sessions to Calendar & Analytics",
                  ].map((step) => (
                    <div key={step} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Overview */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 max-w-2xl space-y-2">
          <Badge variant="outline">Core Capabilities</Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight">
            One unified operating system for focus and execution
          </h2>
          <p className="text-secondary-foreground">
            Built with React, FastAPI, PostgreSQL, pgvector, LangGraph, and the official Model
            Context Protocol SDK.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Card key={mod.title} className="hover:border-primary/40 transition-colors">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{mod.title}</CardTitle>
                  <CardDescription>{mod.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How LifeOS Works */}
      <section id="workflow" className="border-y border-border bg-sidebar/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-12 max-w-2xl space-y-2">
            <Badge variant="secondary">How LifeOS Works</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              From intent to verified action
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <Card key={item.step}>
                <CardHeader>
                  <span className="font-display text-2xl font-bold text-primary">
                    {item.step}
                  </span>
                  <CardTitle className="pt-1">{item.title}</CardTitle>
                  <CardDescription>{item.detail}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Highlights & CTA */}
      <section id="architecture" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-secondary">
                <Cpu className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Configurable AI Stack
                </span>
              </div>
              <CardTitle>Gemini &amp; OpenAI Provider Abstraction</CardTitle>
              <CardDescription>
                Switch models cleanly via environment configuration while retaining structured
                outputs, tool calling, and RAG embeddings.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-primary">
                <Layers className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Modular Full-Stack Architecture
                </span>
              </div>
              <CardTitle>PostgreSQL + pgvector + FastAPI + React</CardTitle>
              <CardDescription>
                Strict schema validation, Alembic migrations, design-token theming, and OpenAPI
                documentation out of the box.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="mt-12 border-primary/30 bg-gradient-to-r from-primary-soft via-card to-secondary-soft">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold">
                Ready to explore the Phase 1 workspace?
              </h3>
              <p className="text-sm text-secondary-foreground">
                Inspect live FastAPI health telemetry, PostgreSQL readiness, and the LifeOS design
                system.
              </p>
            </div>
            <Link to="/dashboard">
              <Button size="lg">
                Launch Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        LifeOS — AI Life Management Agent &bull; Phase 1 Foundation
      </footer>
    </div>
  );
}
