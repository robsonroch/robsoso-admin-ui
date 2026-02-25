import { createHttpClient } from "./http";
import type { DataSourceAction, DataSourceSchema } from "../../types/bff";

const bffBaseUrl = import.meta.env.VITE_BFF_BASE_URL ?? "";
const client = createHttpClient(bffBaseUrl);

export type DataSourceActionKey =
  | "list"
  | "get"
  | "create"
  | "update"
  | "delete";

const replacePathParams = (
  path: string,
  params: Record<string, string | number>,
) => {
  let updated = path;
  Object.entries(params).forEach(([key, value]) => {
    updated = updated.replace(`{${key}}`, String(value));
  });
  return updated;
};

export const executeDataSource = async (
  schema: DataSourceSchema | undefined,
  actionKey: DataSourceActionKey,
  params?: Record<string, string | number>,
  payload?: unknown,
) => {
  const action = schema?.[actionKey] as DataSourceAction | undefined;
  if (!action?.path || !action.method) {
    throw new Error(`DataSource action ${actionKey} is not configured`);
  }

  const path = replacePathParams(action.path, params ?? {});
  const method = action.method.toLowerCase();

  const response = await client.request({
    url: path,
    method,
    data: payload,
  });
  return response.data;
};
