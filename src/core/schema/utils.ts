import type {
  BootstrapResponse,
  ModuleSchema,
  PageSchema,
} from "../../types/bff";

export const sortByOrder = <T extends { order?: number }>(
  items: T[] = [],
): T[] => {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const findPageByRoute = (
  bootstrap: BootstrapResponse | null,
  route: string,
): { module?: ModuleSchema; page?: PageSchema } => {
  if (!bootstrap) return {};
  for (const module of bootstrap.modules) {
    const page = module.pages.find((item) => item.route === route);
    if (page) {
      return { module, page };
    }
  }
  return {};
};

export const findPageByKey = (
  bootstrap: BootstrapResponse | null,
  pageKey: string,
): { module?: ModuleSchema; page?: PageSchema } => {
  if (!bootstrap) return {};
  for (const module of bootstrap.modules) {
    const page = module.pages.find((item) => item.key === pageKey);
    if (page) {
      return { module, page };
    }
  }
  return {};
};

export const allPages = (bootstrap: BootstrapResponse | null): PageSchema[] => {
  if (!bootstrap) return [];
  return bootstrap.modules.flatMap((module) => module.pages);
};
