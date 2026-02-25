import type { RouteObject } from "react-router-dom";
import type { BootstrapResponse } from "../types/bff";
import { sortByOrder } from "../core/schema/utils";
import { PermissionGuard } from "../core/permissions/PermissionGuard";
import { DynamicPage } from "./DynamicPage";

export const buildDynamicRoutes = (
  bootstrap: BootstrapResponse | null,
): RouteObject[] => {
  if (!bootstrap) return [];
  const modules = sortByOrder(bootstrap.modules ?? []);

  return modules.flatMap((module) =>
    sortByOrder(module.pages)
      .filter((page) => Boolean(page.route))
      .map((page) => ({
        path: page.route,
        element: (
          <PermissionGuard
            requiredAny={page.requiredAny}
            requiredAll={page.requiredAll}
          >
            <DynamicPage pageKey={page.key ?? ""} />
          </PermissionGuard>
        ),
      })),
  );
};
