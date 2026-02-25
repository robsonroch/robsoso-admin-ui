import {
  Box,
  Button,
  Grid,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import type { ChangeEvent, FormEvent } from "react";
import { useMemo, useState } from "react";
import type {
  DataSourceAction,
  FormDefinition,
  FormFieldSchema,
  PageSchema,
} from "../../types/bff";
import { executeDataSource } from "../../core/api/dataSourceExecutor";
import { AssignmentMultiSelect } from "./AssignmentMultiSelect";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../core/ui/useToast";
import { createHttpClient } from "../../core/api/http";

export type DynamicFormProps = {
  page: PageSchema;
  definition?: FormDefinition;
  initialValues?: Record<string, unknown>;
};

const resolveDefinition = (page: PageSchema, override?: FormDefinition) => {
  if (override) return override;
  return page.forms?.create ?? page.forms?.edit;
};

const getInitialValue = (
  field: FormFieldSchema,
  initialValues?: Record<string, unknown>,
) => {
  if (initialValues && field.name && initialValues[field.name] !== undefined) {
    return initialValues[field.name];
  }
  if (field.default !== undefined) {
    return field.default;
  }
  return field.type === "boolean" || field.type === "switch" ? false : "";
};

const bffBaseUrl = import.meta.env.VITE_BFF_BASE_URL ?? "";
const client = createHttpClient(bffBaseUrl);

const executeFormSubmit = async (
  action: DataSourceAction,
  payload: unknown,
) => {
  const method = action.method?.toLowerCase();
  if (!method || !action.path) {
    throw new Error("Form submit action is invalid");
  }
  const response = await client.request({
    url: action.path,
    method,
    data: payload,
  });
  return response.data;
};

export const DynamicForm = ({
  page,
  definition,
  initialValues,
}: DynamicFormProps) => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const formDefinition = resolveDefinition(page, definition);

  const fields = formDefinition?.fields ?? [];
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const initial: Record<string, unknown> = {};
    fields.forEach((field) => {
      if (field.name) {
        initial[field.name] = getInitialValue(field, initialValues);
      }
    });
    return initial;
  });

  const assignments = useMemo(
    () => page.forms?.assignments ?? [],
    [page.forms?.assignments],
  );

  const handleChange = (name: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      let response: Record<string, unknown> | undefined;
      if (formDefinition?.submit) {
        response = await executeFormSubmit(formDefinition.submit, values);
      } else if (page.dataSource?.create) {
        response = await executeDataSource(
          page.dataSource,
          "create",
          undefined,
          values,
        );
      } else {
        showToast("Formulário sem ação de envio configurada.", "warning");
        return;
      }
      showToast("Registro salvo com sucesso.", "success");
      const route = formDefinition?.afterSave?.route;
      if (route) {
        const id = response?.id ?? response?.key;
        const resolved = id ? route.replace("{id}", String(id)) : route;
        navigate(resolved);
      }
    } catch (error) {
      console.error(error);
      showToast("Falha ao salvar formulário.", "error");
    }
  };

  if (!formDefinition) {
    return <Typography>FormDefinition não configurado.</Typography>;
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        {fields.map((field) => (
          <Grid item xs={12} md={6} key={field.name}>
            {field.type === "switch" || field.type === "boolean" ? (
              <Box display="flex" alignItems="center" gap={1}>
                <Switch
                  checked={Boolean(values[field.name ?? ""])}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    handleChange(field.name ?? "", event.target.checked)
                  }
                />
                <Typography>{field.label ?? field.name}</Typography>
              </Box>
            ) : (
              <TextField
                fullWidth
                type={
                  field.type === "password"
                    ? "password"
                    : field.type === "email"
                      ? "email"
                      : "text"
                }
                label={field.label ?? field.name}
                required={field.required}
                value={values[field.name ?? ""] ?? ""}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleChange(field.name ?? "", event.target.value)
                }
              />
            )}
          </Grid>
        ))}
      </Grid>
      {assignments.map((assignment) => (
        <AssignmentMultiSelect
          key={assignment.key}
          assignment={assignment}
          dataSource={page.dataSource}
        />
      ))}
      <Box mt={3} display="flex" justifyContent="flex-end">
        <Button type="submit" variant="contained">
          Salvar
        </Button>
      </Box>
    </Box>
  );
};
