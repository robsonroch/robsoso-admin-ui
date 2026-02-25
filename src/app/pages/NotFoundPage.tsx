import { Alert, Box } from "@mui/material";

export const NotFoundPage = () => {
  return (
    <Box p={3}>
      <Alert severity="info">Página não encontrada.</Alert>
    </Box>
  );
};
