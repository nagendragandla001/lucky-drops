import type React from "react";
import AuthLayout from "../layouts/Authlayout";
import AppLayout from "../layouts/AppLayout";

export interface AppRoute {
  path: string;
  component?: () => Promise<{ default: React.ComponentType<any> }>;
  layout?: React.ComponentType<{ children: React.ReactNode }>;
  roles?: string[];
  children?: AppRoute[];
}
export const routes: AppRoute[] = [
  {
    path: "/login",
    component: () => import("../pages/auth/Login"),
    layout: AuthLayout,
  },
  {
    path: "/",
    component: () => import("../pages/public/Home"),
    layout: AppLayout,
  },
  {
    path: "/unauthorized",
    layout: AuthLayout,
    component: () => import("../pages/public/Unauthorized"),
  },
  {
    path: "*",
    component: () => import("../pages/public/NotFound"),
  },
  {
    path: "/dashboard",
    layout: AuthLayout,
    component: () => import("../pages/dashboard/Overview"),
    roles: ["admin", "user"],
    children: [
      {
        path: "analytics",
        component: () => import("../pages/dashboard/Analytics"),
      },
      {
        path: "reports",
        component: () => import("../pages/dashboard/Reports"),
        roles: ["user"],
      },
    ],
  },
];
