import type { ReactElement } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import TableChartIcon from "@mui/icons-material/TableChart";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import EditNoteIcon from "@mui/icons-material/EditNote";
import WidgetsIcon from "@mui/icons-material/Widgets";

const iconMap: Record<string, ReactElement> = {
  dashboard: <DashboardIcon />,
  grid: <TableChartIcon />,
  hub: <ViewModuleIcon />,
  form: <EditNoteIcon />,
};

export const resolveIcon = (name?: string) => {
  if (!name) return <WidgetsIcon />;
  const key = name.toLowerCase();
  return iconMap[key] ?? <WidgetsIcon />;
};
