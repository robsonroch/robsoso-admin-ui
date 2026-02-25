export type UserPreferences = {
  theme?: string;
  density?: string;
  language?: string;
  homeModule?: string;
  favorites?: string[];
};

export type AssignmentMap = {
  value?: string;
  label?: string;
};

export type AssignmentEndpoint = {
  method?: string;
  path?: string;
  map?: AssignmentMap;
};

export type AssignmentSchema = {
  key?: string;
  title?: string;
  type?: string;
  source?: AssignmentEndpoint;
  load?: AssignmentEndpoint;
  save?: AssignmentEndpoint;
  requiredAny?: string[];
  requiredAll?: string[];
};

export type DataSourceAction = {
  method?: string;
  path?: string;
  query?: string[];
};

export type DataSourceSchema = {
  service?: string;
  resource?: string;
  get?: DataSourceAction;
  create?: DataSourceAction;
  update?: DataSourceAction;
  delete?: DataSourceAction;
  list?: DataSourceAction;
};

export type FormFieldSchema = {
  name?: string;
  label?: string;
  type?: string;
  required?: boolean;
  default?: string;
};

export type AfterSaveSchema = {
  route?: string;
};

export type FormDefinition = {
  route?: string;
  title?: string;
  fields?: FormFieldSchema[];
  submit?: DataSourceAction;
  afterSave?: AfterSaveSchema;
};

export type FormSchema = {
  create?: FormDefinition;
  edit?: FormDefinition;
  assignments?: AssignmentSchema[];
};

export type GridActionSchema = {
  key?: string;
  label?: string;
  icon?: string;
  type?: string;
  to?: string;
  requiredAny?: string[];
  requiredAll?: string[];
};

export type GridColumnSchema = {
  field?: string;
  label?: string;
  type?: string;
};

export type SortSchema = {
  field?: string;
  dir?: string;
};

export type TopBarActionSchema = {
  key?: string;
  label?: string;
  icon?: string;
  type?: string;
  to?: string;
  requiredAny?: string[];
  requiredAll?: string[];
};

export type GridSchema = {
  rowId?: string;
  defaultSort?: SortSchema[];
  columns?: GridColumnSchema[];
  actions?: GridActionSchema[];
  topBar?: TopBarActionSchema[];
};

export type TileSchema = {
  label?: string;
  route?: string;
  icon?: string;
  requiredAny?: string[];
  requiredAll?: string[];
};

export type PermissionsSchema = {
  view?: string[];
  create?: string[];
  edit?: string[];
  delete?: string[];
};

export type PageSchema = {
  key?: string;
  type?: string;
  route?: string;
  label?: string;
  icon?: string;
  order?: number;
  requiredAny?: string[];
  requiredAll?: string[];
  tiles?: TileSchema[];
  dataSource?: DataSourceSchema;
  permissions?: PermissionsSchema;
  grid?: GridSchema;
  forms?: FormSchema;
};

export type ModuleSchema = {
  key: string;
  label?: string;
  icon?: string;
  order?: number;
  entryRoute?: string;
  requiredAny?: string[];
  requiredAll?: string[];
  pages: PageSchema[];
};

export type HeaderConfig = {
  showUserMenu?: boolean;
  showNotifications?: boolean;
};

export type SidebarConfig = {
  collapsedDefault?: boolean;
};

export type ShellConfig = {
  header?: HeaderConfig;
  sidebar?: SidebarConfig;
};

export type AppConfig = {
  key: string;
  version: string;
  build?: string;
  shell?: ShellConfig;
};

export type UserContext = {
  id: string;
  name?: string;
  roles: string[];
  permissions: string[];
};

export type BootstrapResponse = {
  app: AppConfig;
  user: UserContext;
  preferences: UserPreferences;
  modules: ModuleSchema[];
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type TokenResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
};
