import { Box, Button } from "@mui/material";
import type { PageSchema, TopBarActionSchema } from "../../types/bff";
import { useNavigate } from "react-router-dom";
import { useCanAccess } from "../../core/permissions/useCanAccess";

export const TopBarActions = ({
  actions,
}: {
  actions: TopBarActionSchema[];
  page: PageSchema;
}) => {
  const navigate = useNavigate();
  const canAccess = useCanAccess();

  return (
    <Box display="flex" gap={1} mb={2}>
      {actions
        .filter((action) => canAccess(action.requiredAny, action.requiredAll))
        .map((action) => (
          <Button
            key={action.key}
            variant="outlined"
            onClick={() => {
              if (action.type === "route" && action.to) {
                navigate(action.to);
              }
            }}
          >
            {action.label ?? action.key}
          </Button>
        ))}
    </Box>
  );
};
