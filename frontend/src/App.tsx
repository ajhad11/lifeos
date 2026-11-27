import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { AppLayout } from "@/layouts/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { LandingPage } from "@/pages/LandingPage";
import { ModuleBlueprintPage } from "@/pages/ModuleBlueprintPage";
import { APP_NAV_ITEMS } from "@/utils/navigation";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  const secondaryRoutes = APP_NAV_ITEMS.filter((item) => item.path !== "/dashboard");

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/login"
              element={
                <div className="min-h-screen bg-background p-6 max-w-3xl mx-auto flex flex-col justify-center">
                  <ModuleBlueprintPage
                    title="Authentication (Login)"
                    phase="Phase 2 / 3"
                    summary="JWT login, registration, password reset, and user onboarding flows."
                    apiPrefix="/api/auth/login"
                  />
                </div>
              }
            />
            <Route
              path="/register"
              element={
                <div className="min-h-screen bg-background p-6 max-w-3xl mx-auto flex flex-col justify-center">
                  <ModuleBlueprintPage
                    title="Create LifeOS Account"
                    phase="Phase 2 / 3"
                    summary="Secure registration with full name, email, password validation, and onboarding."
                    apiPrefix="/api/auth/register"
                  />
                </div>
              }
            />

            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              {secondaryRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <ModuleBlueprintPage
                      title={route.label}
                      phase={route.phase}
                      summary={route.summary}
                      apiPrefix={route.apiPrefix}
                    />
                  }
                />
              ))}
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
