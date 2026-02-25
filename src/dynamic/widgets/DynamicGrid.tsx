import { Box, CircularProgress } from "@mui/material";
import {
  DataGrid,
  type GridColDef,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { useEffect, useMemo, useState } from "react";
import type { PageSchema } from "../../types/bff";
import { executeDataSource } from "../../core/api/dataSourceExecutor";
import { RowActions } from "./RowActions";
import { TopBarActions } from "./TopBarActions";

export const DynamicGrid = ({ page }: { page: PageSchema }) => {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);

  const grid = page.grid;
  const dataSource = page.dataSource;

  const columns = useMemo<GridColDef[]>(() => {
    const baseColumns: GridColDef[] = (grid?.columns ?? []).map((column) => ({
      field: column.field ?? "",
      headerName: column.label ?? column.field ?? "",
      flex: 1,
    }));

    if (grid?.actions?.length) {
      baseColumns.push({
        field: "__actions__",
        headerName: "Ações",
        sortable: false,
        filterable: false,
        width: 140,
        renderCell: (params: GridRenderCellParams) => (
          <RowActions
            actions={grid.actions ?? []}
            row={params.row}
            page={page}
          />
        ),
      });
    }

    return baseColumns;
  }, [grid?.columns, grid?.actions, page]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!dataSource?.list) return;
      setLoading(true);
      try {
        const response = await executeDataSource(dataSource, "list");
        const items = Array.isArray(response)
          ? response
          : Array.isArray(response?.items)
            ? response.items
            : Array.isArray(response?.data)
              ? response.data
              : [];
        if (active) {
          setRows(items as Record<string, unknown>[]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [dataSource]);

  if (loading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        minHeight={200}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <TopBarActions actions={grid?.topBar ?? []} page={page} />
      <DataGrid
        autoHeight
        rows={rows}
        columns={columns}
        getRowId={(row: Record<string, unknown>) =>
          row?.[grid?.rowId ?? "id"] ?? row?.id ?? row?.key
        }
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
      />
    </Box>
  );
};
