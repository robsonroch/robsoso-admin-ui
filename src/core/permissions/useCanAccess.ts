import { canAccess } from "./canAccess";
import { useBootstrap } from "../../app/bootstrap/useBootstrap";

export const useCanAccess = () => {
  const { bootstrap } = useBootstrap();
  const permissions = bootstrap?.user.permissions ?? [];

  return (requiredAny?: string[], requiredAll?: string[]) =>
    canAccess(requiredAny, requiredAll, permissions);
};
