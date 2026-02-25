import { Alert, Box, CircularProgress, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useBootstrap } from "../app/bootstrap/useBootstrap";
import { createAppTheme } from "../core/theme/theme";
import { HeaderBar } from "./HeaderBar";
import { SidebarNav } from "./SidebarNav";

export const AppShell = ({ children }: { children?: React.ReactNode }) => {
  const { bootstrap, isLoading, schemaError } = useBootstrap();
  const theme = createAppTheme(bootstrap?.preferences ?? null);

  if (isLoading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box display="flex" minHeight="100vh">
        <SidebarNav />
        <Box flex={1} display="flex" flexDirection="column">
          <HeaderBar />
          <Box component="main" flex={1} p={3}>
            {schemaError ? (
              <Alert severity="error">Schema inválido: {schemaError}</Alert>
            ) : children ? (
              children
            ) : (
              <Outlet />
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};
