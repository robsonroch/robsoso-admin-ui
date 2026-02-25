import {
  AppBar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import { useAuth } from "../core/auth/useAuth";
import { useBootstrap } from "../app/bootstrap/useBootstrap";
import { PreferencesDialog } from "./PreferencesDialog";

export const HeaderBar = () => {
  const { logout } = useAuth();
  const { bootstrap } = useBootstrap();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {bootstrap?.app.key ?? "RobSSO"}
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <IconButton onClick={() => setPrefsOpen(true)} color="inherit">
            <SettingsIcon />
          </IconButton>
          <Button
            color="inherit"
            startIcon={<AccountCircleIcon />}
            onClick={handleOpenMenu}
          >
            {bootstrap?.user.name ?? bootstrap?.user.id}
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleCloseMenu}
          >
            <MenuItem
              onClick={() => {
                handleCloseMenu();
                logout();
              }}
            >
              Sair
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
      <PreferencesDialog open={prefsOpen} onClose={() => setPrefsOpen(false)} />
    </AppBar>
  );
};
