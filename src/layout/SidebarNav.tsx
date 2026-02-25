import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Toolbar,
} from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";
import { useBootstrap } from "../app/bootstrap/useBootstrap";
import { sortByOrder } from "../core/schema/utils";
import { useCanAccess } from "../core/permissions/useCanAccess";
import { resolveIcon } from "../core/ui/iconUtils";

const drawerWidth = 260;

export const SidebarNav = () => {
  const { bootstrap } = useBootstrap();
  const canAccess = useCanAccess();
  const location = useLocation();

  const modules = sortByOrder(bootstrap?.modules ?? []);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        {modules.map((module) => {
          if (!canAccess(module.requiredAny, module.requiredAll)) {
            return null;
          }
          const pages = sortByOrder(module.pages).filter((page) =>
            canAccess(page.requiredAny, page.requiredAll),
          );
          return (
            <Box key={module.key}>
              <List
                subheader={
                  <ListSubheader>{module.label ?? module.key}</ListSubheader>
                }
              >
                {pages.map((page) => (
                  <ListItemButton
                    key={page.key}
                    component={NavLink}
                    to={page.route ?? "/home"}
                    selected={location.pathname === page.route}
                  >
                    <ListItemIcon>
                      {resolveIcon(page.icon ?? page.type)}
                    </ListItemIcon>
                    <ListItemText primary={page.label ?? page.key} />
                  </ListItemButton>
                ))}
              </List>
              <Divider />
            </Box>
          );
        })}
      </Box>
    </Drawer>
  );
};
