import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { useEffect, useState } from "react";
import type { AssignmentSchema, DataSourceSchema } from "../../types/bff";
import { createHttpClient } from "../../core/api/http";
import { useToast } from "../../core/ui/useToast";
import { useCanAccess } from "../../core/permissions/useCanAccess";

const bffBaseUrl = import.meta.env.VITE_BFF_BASE_URL ?? "";
const client = createHttpClient(bffBaseUrl);

export const AssignmentMultiSelect = ({
  assignment,
}: {
  assignment: AssignmentSchema;
  dataSource?: DataSourceSchema;
}) => {
  const { showToast } = useToast();
  const canAccess = useCanAccess();
  const [options, setOptions] = useState<Record<string, string>[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    const loadOptions = async () => {
      if (!assignment.source?.path || !assignment.source?.method) return;
      try {
        const response = await client.request({
          url: assignment.source.path,
          method: assignment.source.method.toLowerCase(),
        });
        const items = Array.isArray(response.data)
          ? response.data
          : (response.data?.items ?? []);
        if (active) {
          setOptions(items as Record<string, string>[]);
        }
      } catch (error) {
        console.error(error);
        showToast("Falha ao carregar opções de atribuição.", "error");
      }
    };

    const loadSelected = async () => {
      if (!assignment.load?.path || !assignment.load?.method) return;
      try {
        const response = await client.request({
          url: assignment.load.path,
          method: assignment.load.method.toLowerCase(),
        });
        const items = Array.isArray(response.data)
          ? response.data
          : (response.data?.items ?? []);
        if (active) {
          setSelected(items as string[]);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadOptions();
    loadSelected();
    return () => {
      active = false;
    };
  }, [assignment, showToast]);

  if (!canAccess(assignment.requiredAny, assignment.requiredAll)) {
    return null;
  }

  const handleSave = async (value: string[]) => {
    if (!assignment.save?.path || !assignment.save?.method) {
      return;
    }
    try {
      await client.request({
        url: assignment.save.path,
        method: assignment.save.method.toLowerCase(),
        data: value,
      });
      showToast("Atribuições atualizadas.", "success");
    } catch (error) {
      console.error(error);
      showToast("Falha ao salvar atribuições.", "error");
    }
  };

  const valueKey = assignment.source?.map?.value ?? "value";
  const labelKey = assignment.source?.map?.label ?? "label";

  return (
    <Box mt={2}>
      <FormControl fullWidth>
        <InputLabel>{assignment.title ?? assignment.key}</InputLabel>
        <Select
          multiple
          label={assignment.title ?? assignment.key}
          value={selected}
          onChange={(event: SelectChangeEvent<string[]>) => {
            const value = event.target.value as string[];
            setSelected(value);
            handleSave(value);
          }}
          renderValue={(selectedValues: string[]) => (
            <Box display="flex" gap={1} flexWrap="wrap">
              {selectedValues.map((value: string) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
        >
          {options.map((option) => (
            <MenuItem key={option[valueKey]} value={option[valueKey]}>
              {option[labelKey]}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
