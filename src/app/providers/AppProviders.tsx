import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useMemo } from "react";
import { createAppTheme } from "../../core/theme/theme";
import { ToastProvider } from "../../core/ui/ToastProvider";
import { AuthProvider } from "../../core/auth/AuthContext";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useMemo(() => new QueryClient(), []);
  const theme = useMemo(() => createAppTheme(null), []);

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
};
