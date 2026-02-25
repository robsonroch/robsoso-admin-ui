import { BrowserRouter, useRoutes } from "react-router-dom";
import { AppProviders } from "./app/providers/AppProviders";
import { ErrorBoundary } from "./core/ui/ErrorBoundary";
import { LoginPage } from "./app/pages/LoginPage";
import { RequireAuth } from "./app/routes/RequireAuth";
import { BootstrapProvider } from "./app/bootstrap/BootstrapProvider";
import { AppShell } from "./layout/AppShell";
import { AppShellRoutes } from "./app/routes/AppShellRoutes";

function AppRoutes() {
  const routes = useRoutes([
    { path: "/login", element: <LoginPage /> },
    {
      path: "/*",
      element: (
        <RequireAuth>
          <BootstrapProvider>
            <AppShell>
              <AppShellRoutes />
            </AppShell>
          </BootstrapProvider>
        </RequireAuth>
      ),
    },
  ]);

  return routes;
}

const App = () => (
  <AppProviders>
    <ErrorBoundary>
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  </AppProviders>
);

export default App;
