import { Navigate } from "react-router-dom";
import { useBootstrap } from "../bootstrap/useBootstrap";
import { useCanAccess } from "../../core/permissions/useCanAccess";

export const HomeRedirect = () => {
  const { bootstrap } = useBootstrap();
  const canAccess = useCanAccess();

  const homeModule = bootstrap?.preferences?.homeModule;
  if (homeModule) {
    const module = bootstrap?.modules.find((item) => item.key === homeModule);
    if (module && canAccess(module.requiredAny, module.requiredAll)) {
      return <Navigate to={module.entryRoute ?? "/home"} replace />;
    }
  }

  return <Navigate to="/home" replace />;
};
