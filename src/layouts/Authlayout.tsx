// src/layouts/AuthLayout.tsx
import { Outlet } from "react-router-dom";

interface Props {
  children?: React.ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        {children ?? <Outlet />}
      </div>
    </div>
  );
};

export default AuthLayout;
