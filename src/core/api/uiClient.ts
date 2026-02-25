import type {
  BootstrapResponse,
  ModuleSchema,
  UserPreferences,
} from "../../types/bff";
import { createHttpClient } from "./http";

const bffBaseUrl = import.meta.env.VITE_BFF_BASE_URL ?? "";

const client = createHttpClient(bffBaseUrl);

export const uiClient = {
  async getBootstrap(): Promise<BootstrapResponse> {
    const { data } = await client.get<BootstrapResponse>("/ui/bootstrap");
    return data;
  },
  async getModuleSchema(moduleKey: string): Promise<ModuleSchema> {
    const { data } = await client.get<ModuleSchema>(`/ui/module/${moduleKey}`);
    return data;
  },
  async getPreferences(): Promise<UserPreferences> {
    const { data } = await client.get<UserPreferences>("/ui/preferences");
    return data;
  },
  async updatePreferences(payload: UserPreferences): Promise<UserPreferences> {
    const { data } = await client.put<UserPreferences>(
      "/ui/preferences",
      payload,
    );
    return data;
  },
  async reloadSchema(): Promise<void> {
    await client.post("/ui/reload-schema");
  },
};
