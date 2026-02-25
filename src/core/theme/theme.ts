import { createTheme, type Theme } from "@mui/material/styles";
import type { UserPreferences } from "../../types/bff";

const basePalette = {
  padroeiro: {
    mode: "light" as const,
    primary: { main: "#005E6A" },
    secondary: { main: "#B45309" },
    background: { default: "#F6F7F9", paper: "#FFFFFF" },
  },
  noite: {
    mode: "dark" as const,
    primary: { main: "#6DA7FF" },
    secondary: { main: "#F0B429" },
    background: { default: "#0E1116", paper: "#141A22" },
  },
  sereno: {
    mode: "light" as const,
    primary: { main: "#2F6DAE" },
    secondary: { main: "#5E9EA0" },
    background: { default: "#F2F6F8", paper: "#FFFFFF" },
  },
};

export const createAppTheme = (preferences: UserPreferences | null): Theme => {
  const themeName = preferences?.theme ?? "padroeiro";
  const density = preferences?.density ?? "standard";
  const palette =
    basePalette[themeName as keyof typeof basePalette] ?? basePalette.padroeiro;

  return createTheme({
    palette,
    spacing: density === "compact" ? 6 : density === "comfortable" ? 10 : 8,
    components: {
      MuiDataGrid: {
        defaultProps: {
          density:
            density === "comfortable"
              ? "comfortable"
              : density === "compact"
                ? "compact"
                : "standard",
        },
      },
      MuiButton: {
        defaultProps: {
          size: density === "compact" ? "small" : "medium",
        },
      },
    },
  });
};
