import type { ReactNode } from "react";
import { canAccess } from "./canAccess";
import { useBootstrap } from "../../app/bootstrap/useBootstrap";
import { NotAuthorizedPage } from "../../app/pages/NotAuthorizedPage";

export type PermissionGuardProps = {
  requiredAny?: string[];
  requiredAll?: string[];
  fallback?: ReactNode;
  children: ReactNode;
};

export const PermissionGuard = ({
  requiredAny,
  requiredAll,
  fallback,
  children,
}: PermissionGuardProps) => {
  const { bootstrap } = useBootstrap();
  const permissions = bootstrap?.user.permissions ?? [];

  if (!canAccess(requiredAny, requiredAll, permissions)) {
    return <>{fallback ?? <NotAuthorizedPage />}</>;
  }

  return <>{children}</>;
};
