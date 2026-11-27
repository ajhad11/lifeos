import {
  BarChart3,
  BookOpen,
  Bot,
  CalendarDays,
  CheckSquare,
  Flame,
  LayoutDashboard,
  NotebookPen,
  Plug,
  Settings,
  Target,
  type LucideIcon,
} from "lucide-react";

export interface NavItemConfig {
  path: string;
  label: string;
  icon: LucideIcon;
  phase: string;
  summary: string;
  apiPrefix?: string;
}

export const APP_NAV_ITEMS: NavItemConfig[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    phase: "Phase 1 / 2",
    summary: "Central command center for tasks, daily schedule, goals, and live system readiness.",
    apiPrefix: "/api/analytics/overview",
  },
  {
    path: "/assistant",
    label: "AI Assistant",
    icon: Bot,
    phase: "Phase 5 / 7",
    summary: "Conversational multi-agent assistant with tool calling, session memory, and confirmation flows.",
    apiPrefix: "/api/ai/chat",
  },
  {
    path: "/tasks",
    label: "My Tasks",
    icon: CheckSquare,
    phase: "Phase 2 / 4",
    summary: "List, Kanban, Calendar, and Priority views backed by PostgreSQL task workflows.",
    apiPrefix: "/api/tasks",
  },
  {
    path: "/calendar",
    label: "Calendar",
    icon: CalendarDays,
    phase: "Phase 2 / 4",
    summary: "Interactive Daily, Weekly, Monthly, and Agenda scheduler with conflict detection.",
    apiPrefix: "/api/events",
  },
  {
    path: "/study",
    label: "Study Planner",
    icon: BookOpen,
    phase: "Phase 2 / 5",
    summary: "Subjects, chapters, exam dates, and AI-generated balanced study timetables.",
    apiPrefix: "/api/study/subjects",
  },
  {
    path: "/goals",
    label: "Goals",
    icon: Target,
    phase: "Phase 2 / 4",
    summary: "Academic, career, health, personal, and financial goals with milestones.",
    apiPrefix: "/api/goals",
  },
  {
    path: "/habits",
    label: "Habits",
    icon: Flame,
    phase: "Phase 2 / 8",
    summary: "Daily habit check-ins, streak consistency tracking, and supportive feedback.",
    apiPrefix: "/api/habits",
  },
  {
    path: "/notes",
    label: "Notes",
    icon: NotebookPen,
    phase: "Phase 2 / 5",
    summary: "Knowledge manager with rich editing, tagging, and pgvector RAG semantic search.",
    apiPrefix: "/api/notes",
  },
  {
    path: "/analytics",
    label: "Analytics",
    icon: BarChart3,
    phase: "Phase 2 / 8",
    summary: "Real activity metrics, completion trends, study distribution, and AI summaries.",
    apiPrefix: "/api/analytics/weekly",
  },
  {
    path: "/integrations",
    label: "Integrations",
    icon: Plug,
    phase: "Phase 8",
    summary: "OAuth connections for Google Calendar, Gmail, Drive, Notion, and Outlook.",
  },
  {
    path: "/settings",
    label: "Settings",
    icon: Settings,
    phase: "Phase 3 / 8",
    summary: "Profile preferences, working hours, notification rules, and AI provider selection.",
  },
];

export function findNavItem(pathname: string): NavItemConfig | undefined {
  return APP_NAV_ITEMS.find((item) => pathname.startsWith(item.path));
}
