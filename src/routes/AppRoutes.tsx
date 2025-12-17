import { Fragment, Suspense } from "react";
import { lazyComponent } from "./lazyComponent";
import { routes, type AppRoute } from "./routeConfig";
import { Route, Routes } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";

const renderRoutes = (
  routes: AppRoute[],
  parentLayout?: React.ComponentType<{ children: React.ReactNode }>
) => {
  return routes.map((route) => {
    const Component = lazyComponent(route.component);
    // if route has its own layout use it; otherwise inherit parent layout
    const Layout = route.layout ?? parentLayout;

    const content = Component ? (
      <Suspense fallback={<div className="p-4">Loading....</div>}>
        <Component />
      </Suspense>
    ) : (
      <Fragment />
    );

    const wrappedContent = Layout ? <Layout>{content}</Layout> : content;

    // ---------- ROUTES WITH CHILDREN (nested) ----------
    if (route.children && route.children.length > 0) {
      const ParentGuard = route.roles ? PrivateRoute : Fragment;

      return (
        <Route
          key={route.path}
          path={route.path}
          element={<ParentGuard roles={route.roles} />}
        >
          {/* index for this segment (e.g. /dashboard) */}
          {route.component && <Route index element={wrappedContent} />}

          {/* recursively render children, inheriting this route's layout */}
          {renderRoutes(route.children, route.layout ?? parentLayout)}
        </Route>
      );
    }

    // ---------- LEAF ROUTES ----------
    const Guard = route.roles ? PrivateRoute : Fragment;

    return (
      <Route
        key={route.path}
        path={route.path}
        element={
          route.roles ? (
            <Guard roles={route.roles}>{wrappedContent}</Guard>
          ) : (
            wrappedContent
          )
        }
      />
    );
  });
};

export const AppRoutes = () => <Routes>{renderRoutes(routes)}</Routes>;
