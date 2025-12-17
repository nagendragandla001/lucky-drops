import { Navigate, Outlet } from "react-router-dom";

interface Props {
  roles?: string[];
  children?: React.ReactNode;
}

export const PrivateRoute = ({ roles, children }: Props) => {
  const isAuthenticated = Boolean(localStorage.getItem("token"));
  const userRole = localStorage.getItem("role");

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(userRole!)) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (children) {
    return <>{children}</>;
  }

  return <Outlet />;
};
