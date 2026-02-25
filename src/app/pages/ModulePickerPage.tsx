import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useBootstrap } from "../bootstrap/useBootstrap";
import { sortByOrder } from "../../core/schema/utils";
import { useCanAccess } from "../../core/permissions/useCanAccess";

export const ModulePickerPage = () => {
  const { bootstrap } = useBootstrap();
  const navigate = useNavigate();
  const canAccess = useCanAccess();

  const modules = sortByOrder(bootstrap?.modules ?? []).filter((module) =>
    canAccess(module.requiredAny, module.requiredAll),
  );

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Escolha um módulo
      </Typography>
      <Grid container spacing={2}>
        {modules.map((module) => (
          <Grid item xs={12} md={4} key={module.key}>
            <Card>
              <CardActionArea
                onClick={() => navigate(module.entryRoute ?? "/home")}
              >
                <CardContent>
                  <Typography variant="h6">
                    {module.label ?? module.key}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {module.entryRoute}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
