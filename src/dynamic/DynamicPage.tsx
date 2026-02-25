import { Alert, Box } from "@mui/material";
import { useBootstrap } from "../app/bootstrap/useBootstrap";
import { findPageByKey } from "../core/schema/utils";
import { HubPage } from "./pages/HubPage";
import { GridPage } from "./pages/GridPage";
import { FormPage } from "./pages/FormPage";

export const DynamicPage = ({ pageKey }: { pageKey: string }) => {
  const { bootstrap } = useBootstrap();
  const { page } = findPageByKey(bootstrap, pageKey);

  if (!page) {
    return (
      <Box>
        <Alert severity="warning">Página não encontrada no schema.</Alert>
      </Box>
    );
  }

  switch (page.type) {
    case "hub":
      return <HubPage page={page} />;
    case "grid":
      return <GridPage page={page} />;
    case "form":
      return <FormPage page={page} />;
    default:
      return <Alert severity="info">PageTypeNotSupported: {page.type}</Alert>;
  }
};
