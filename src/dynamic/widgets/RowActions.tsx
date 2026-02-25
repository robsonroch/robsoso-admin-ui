import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Drawer,
} from "@mui/material";
import { useMemo, useState } from "react";
import type { GridActionSchema, PageSchema } from "../../types/bff";
import { useNavigate } from "react-router-dom";
import { executeDataSource } from "../../core/api/dataSourceExecutor";
import { useToast } from "../../core/ui/useToast";
import { useCanAccess } from "../../core/permissions/useCanAccess";
import { DynamicForm } from "./DynamicForm";

export const RowActions = ({
  actions,
  row,
  page,
}: {
  actions: GridActionSchema[];
  row: Record<string, unknown>;
  page: PageSchema;
}) => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const canAccess = useCanAccess();
  const [drawerAction, setDrawerAction] = useState<GridActionSchema | null>(
    null,
  );
  const [confirmAction, setConfirmAction] = useState<GridActionSchema | null>(
    null,
  );

  const rowId = useMemo(
    () => row?.id ?? row?.key ?? row?.[page.grid?.rowId ?? "id"],
    [row, page],
  );

  const handleDelete = async () => {
    if (!confirmAction) return;
    try {
      await executeDataSource(page.dataSource, "delete", { id: rowId });
      showToast("Registro removido.", "success");
    } catch (error) {
      console.error(error);
      showToast("Falha ao remover registro.", "error");
    } finally {
      setConfirmAction(null);
    }
  };

  return (
    <Box display="flex" gap={1}>
      {actions
        .filter((action) => canAccess(action.requiredAny, action.requiredAll))
        .map((action) => (
          <Button
            key={action.key}
            size="small"
            onClick={() => {
              if (action.type === "route" && action.to) {
                navigate(action.to.replace("{id}", String(rowId)));
              }
              if (action.type === "drawerForm") {
                setDrawerAction(action);
              }
              if (action.type === "confirmDelete") {
                setConfirmAction(action);
              }
            }}
          >
            {action.label ?? action.key}
          </Button>
        ))}

      <Drawer
        anchor="right"
        open={Boolean(drawerAction)}
        onClose={() => setDrawerAction(null)}
      >
        <Box p={3} width={480}>
          <DynamicForm
            page={page}
            definition={page.forms?.edit}
            initialValues={row}
          />
        </Box>
      </Drawer>

      <Dialog
        open={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
      >
        <DialogTitle>Confirmar remoção</DialogTitle>
        <DialogContent>Deseja remover este registro?</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmAction(null)}>Cancelar</Button>
          <Button color="error" onClick={handleDelete}>
            Remover
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
