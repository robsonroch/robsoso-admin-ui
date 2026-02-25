import { Alert, Box } from "@mui/material";

export const NotAuthorizedPage = () => {
  return (
    <Box p={3}>
      <Alert severity="warning">
        Você não tem permissão para acessar esta página.
      </Alert>
    </Box>
  );
};
