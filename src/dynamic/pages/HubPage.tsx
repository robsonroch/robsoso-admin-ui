import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { PageSchema } from "../../types/bff";
import { useCanAccess } from "../../core/permissions/useCanAccess";

export const HubPage = ({ page }: { page: PageSchema }) => {
  const navigate = useNavigate();
  const canAccess = useCanAccess();

  const tiles = (page.tiles ?? []).filter((tile) =>
    canAccess(tile.requiredAny, tile.requiredAll),
  );

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {page.label ?? page.key}
      </Typography>
      <Grid container spacing={2}>
        {tiles.map((tile) => (
          <Grid item xs={12} md={4} key={tile.route ?? tile.label}>
            <Card>
              <CardActionArea onClick={() => navigate(tile.route ?? "/home")}>
                <CardContent>
                  <Typography variant="h6">
                    {tile.label ?? tile.route}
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
