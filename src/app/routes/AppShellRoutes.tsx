import { useRoutes, type RouteObject } from "react-router-dom";
import { useBootstrap } from "../bootstrap/useBootstrap";
import { ModulePickerPage } from "../pages/ModulePickerPage";
import { HomeRedirect } from "./HomeRedirect";
import { NotAuthorizedPage } from "../pages/NotAuthorizedPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { buildDynamicRoutes } from "../../dynamic/DynamicRouter";

export const AppShellRoutes = () => {
  const { bootstrap } = useBootstrap();

  const routes: RouteObject[] = [
    { index: true, element: <HomeRedirect /> },
    { path: "home", element: <ModulePickerPage /> },
    { path: "not-authorized", element: <NotAuthorizedPage /> },
    ...buildDynamicRoutes(bootstrap),
    { path: "*", element: <NotFoundPage /> },
  ];

  return useRoutes(routes);
};
