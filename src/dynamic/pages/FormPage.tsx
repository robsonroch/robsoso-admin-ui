import { Box, Typography } from "@mui/material";
import type { PageSchema } from "../../types/bff";
import { DynamicForm } from "../widgets/DynamicForm";

export const FormPage = ({ page }: { page: PageSchema }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {page.label ?? page.key}
      </Typography>
      <DynamicForm page={page} />
    </Box>
  );
};
