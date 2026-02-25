import { z } from "zod";

export const userPreferencesSchema = z.object({
  theme: z.string().nullish(),
  density: z.string().nullish(),
  language: z.string().nullish(),
  homeModule: z.string().nullish(),
  favorites: z.array(z.string()).optional(),
});

const assignmentMapSchema = z.object({
  value: z.string().optional(),
  label: z.string().optional(),
});

const assignmentEndpointSchema = z.object({
  method: z.string().optional(),
  path: z.string().optional(),
  map: assignmentMapSchema.optional(),
});

const assignmentSchema = z.object({
  key: z.string().optional(),
  title: z.string().optional(),
  type: z.string().optional(),
  source: assignmentEndpointSchema.optional(),
  load: assignmentEndpointSchema.optional(),
  save: assignmentEndpointSchema.optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
});

const dataSourceActionSchema = z.object({
  method: z.string().optional(),
  path: z.string().optional(),
  query: z.array(z.string()).optional(),
});

const dataSourceSchema = z.object({
  service: z.string().optional(),
  resource: z.string().optional(),
  get: dataSourceActionSchema.optional(),
  create: dataSourceActionSchema.optional(),
  update: dataSourceActionSchema.optional(),
  delete: dataSourceActionSchema.optional(),
  list: dataSourceActionSchema.optional(),
});

const formFieldSchema = z.object({
  name: z.string().optional(),
  label: z.string().optional(),
  type: z.string().optional(),
  required: z.boolean().optional(),
  default: z.string().optional(),
});

const afterSaveSchema = z.object({
  route: z.string().optional(),
});

const formDefinitionSchema = z.object({
  route: z.string().optional(),
  title: z.string().optional(),
  fields: z.array(formFieldSchema).optional(),
  submit: dataSourceActionSchema.optional(),
  afterSave: afterSaveSchema.optional(),
});

const formSchema = z.object({
  create: formDefinitionSchema.optional(),
  edit: formDefinitionSchema.optional(),
  assignments: z.array(assignmentSchema).optional(),
});

const gridActionSchema = z.object({
  key: z.string().optional(),
  label: z.string().optional(),
  icon: z.string().optional(),
  type: z.string().optional(),
  to: z.string().optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
});

const gridColumnSchema = z.object({
  field: z.string().optional(),
  label: z.string().optional(),
  type: z.string().optional(),
});

const sortSchema = z.object({
  field: z.string().optional(),
  dir: z.string().optional(),
});

const topBarActionSchema = z.object({
  key: z.string().optional(),
  label: z.string().optional(),
  icon: z.string().optional(),
  type: z.string().optional(),
  to: z.string().optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
});

const gridSchema = z.object({
  rowId: z.string().optional(),
  defaultSort: z.array(sortSchema).optional(),
  columns: z.array(gridColumnSchema).optional(),
  actions: z.array(gridActionSchema).optional(),
  topBar: z.array(topBarActionSchema).optional(),
});

const tileSchema = z.object({
  label: z.string().optional(),
  route: z.string().optional(),
  icon: z.string().optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
});

const permissionsSchema = z.object({
  view: z.array(z.string()).optional(),
  create: z.array(z.string()).optional(),
  edit: z.array(z.string()).optional(),
  delete: z.array(z.string()).optional(),
});

const pageSchema = z.object({
  key: z.string().optional(),
  type: z.string().optional(),
  route: z.string().optional(),
  label: z.string().optional(),
  icon: z.string().optional(),
  order: z.number().optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
  tiles: z.array(tileSchema).optional(),
  dataSource: dataSourceSchema.optional(),
  permissions: permissionsSchema.optional(),
  grid: gridSchema.optional(),
  forms: formSchema.optional(),
});

const moduleSchema = z.object({
  key: z.string(),
  label: z.string().optional(),
  icon: z.string().optional(),
  order: z.number().optional(),
  entryRoute: z.string().optional(),
  requiredAny: z.array(z.string()).optional(),
  requiredAll: z.array(z.string()).optional(),
  pages: z.array(pageSchema),
});

const headerConfigSchema = z.object({
  showUserMenu: z.boolean().optional(),
  showNotifications: z.boolean().optional(),
});

const sidebarConfigSchema = z.object({
  collapsedDefault: z.boolean().optional(),
});

const shellConfigSchema = z.object({
  header: headerConfigSchema.optional(),
  sidebar: sidebarConfigSchema.optional(),
});

const appConfigSchema = z.object({
  key: z.string(),
  version: z.string(),
  build: z.string().optional(),
  shell: shellConfigSchema.optional(),
});

const userContextSchema = z.object({
  id: z.string(),
  name: z.string().nullish(),
  roles: z.array(z.string()),
  permissions: z.array(z.string()),
});

export const bootstrapResponseSchema = z.object({
  app: appConfigSchema,
  user: userContextSchema,
  preferences: userPreferencesSchema,
  modules: z.array(moduleSchema),
});

export type BootstrapValidationResult = {
  success: boolean;
  error?: string;
};

export const validateBootstrap = (
  payload: unknown,
): BootstrapValidationResult => {
  const parsed = bootstrapResponseSchema.safeParse(payload);
  if (parsed.success) {
    return { success: true };
  }
  return { success: false, error: parsed.error.message };
};
