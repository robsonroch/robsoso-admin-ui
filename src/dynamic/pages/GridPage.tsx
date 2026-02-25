import { Box, Typography } from "@mui/material";
import type { PageSchema } from "../../types/bff";
import { DynamicGrid } from "../widgets/DynamicGrid";

export const GridPage = ({ page }: { page: PageSchema }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {page.label ?? page.key}
      </Typography>
      <DynamicGrid page={page} />
    </Box>
  );
};
