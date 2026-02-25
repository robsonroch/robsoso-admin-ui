import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { useMemo, useState } from "react";
import { useBootstrap } from "../app/bootstrap/useBootstrap";
import type { UserPreferences } from "../types/bff";

export type PreferencesDialogProps = {
  open: boolean;
  onClose: () => void;
};

export const PreferencesDialog = ({
  open,
  onClose,
}: PreferencesDialogProps) => {
  const { bootstrap, updatePreferences } = useBootstrap();
  const [draft, setDraft] = useState<UserPreferences | null>(null);
  const form = draft ?? bootstrap?.preferences ?? {};

  const moduleOptions = useMemo(
    () => bootstrap?.modules ?? [],
    [bootstrap?.modules],
  );

  const handleSave = async () => {
    await updatePreferences(form);
    setDraft(null);
    onClose();
  };

  const handleClose = () => {
    setDraft(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Preferências</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <FormControl fullWidth>
            <InputLabel>Tema</InputLabel>
            <Select
              label="Tema"
              value={form.theme ?? ""}
              onChange={(event: SelectChangeEvent) =>
                setDraft((prev) => ({ ...prev, theme: event.target.value }))
              }
            >
              <MenuItem value="padroeiro">Padroeiro</MenuItem>
              <MenuItem value="noite">Noite</MenuItem>
              <MenuItem value="sereno">Sereno</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Densidade</InputLabel>
            <Select
              label="Densidade"
              value={form.density ?? ""}
              onChange={(event: SelectChangeEvent) =>
                setDraft((prev) => ({ ...prev, density: event.target.value }))
              }
            >
              <MenuItem value="compact">Compacta</MenuItem>
              <MenuItem value="standard">Padrão</MenuItem>
              <MenuItem value="comfortable">Confortável</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Módulo inicial</InputLabel>
            <Select
              label="Módulo inicial"
              value={form.homeModule ?? ""}
              onChange={(event: SelectChangeEvent) =>
                setDraft((prev) => ({
                  ...prev,
                  homeModule: event.target.value,
                }))
              }
            >
              <MenuItem value="">Nenhum</MenuItem>
              {moduleOptions.map((module) => (
                <MenuItem key={module.key} value={module.key}>
                  {module.label ?? module.key}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Favoritos</InputLabel>
            <Select
              multiple
              label="Favoritos"
              value={form.favorites ?? []}
              onChange={(event: SelectChangeEvent<string[]>) =>
                setDraft((prev) => ({
                  ...prev,
                  favorites: event.target.value as string[],
                }))
              }
            >
              {moduleOptions.map((module) => (
                <MenuItem key={module.key} value={module.key}>
                  {module.label ?? module.key}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Idioma"
            value={form.language ?? ""}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              setDraft((prev) => ({ ...prev, language: event.target.value }))
            }
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSave}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
};
