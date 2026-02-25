import { createContext, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { BootstrapResponse, UserPreferences } from "../../types/bff";
import { uiClient } from "../../core/api/uiClient";
import { validateBootstrap } from "../../core/schema/validators";
import { useToast } from "../../core/ui/useToast";

export type BootstrapContextValue = {
  bootstrap: BootstrapResponse | null;
  isLoading: boolean;
  isError: boolean;
  schemaError?: string;
  refresh: () => Promise<void>;
  updatePreferences: (prefs: UserPreferences) => Promise<UserPreferences>;
};

export const BootstrapContext = createContext<
  BootstrapContextValue | undefined
>(undefined);

export const BootstrapProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const query = useQuery({
    queryKey: ["bootstrap"],
    queryFn: async () => {
      const data = await uiClient.getBootstrap();
      const validation = validateBootstrap(data);
      if (!validation.success) {
        console.error("Bootstrap schema validation failed", validation.error);
        showToast("Schema inválido recebido do BFF", "error");
      }
      return data;
    },
  });

  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ["bootstrap"] });
  };

  const updatePreferences = async (prefs: UserPreferences) => {
    const updated = await uiClient.updatePreferences(prefs);
    await refresh();
    return updated;
  };

  const schemaError = useMemo(() => {
    if (!query.data) return undefined;
    const validation = validateBootstrap(query.data);
    return validation.success ? undefined : validation.error;
  }, [query.data]);

  const value = useMemo(
    () => ({
      bootstrap: query.data ?? null,
      isLoading: query.isLoading,
      isError: query.isError,
      schemaError,
      refresh,
      updatePreferences,
    }),
    [
      query.data,
      query.isLoading,
      query.isError,
      schemaError,
      refresh,
      updatePreferences,
    ],
  );

  return (
    <BootstrapContext.Provider value={value}>
      {children}
    </BootstrapContext.Provider>
  );
};
