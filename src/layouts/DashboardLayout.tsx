import { Outlet } from "react-router-dom";

interface Props {
  children?: React.ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
      {children ?? <Outlet />}
    </div>
  </div>;
};

export default DashboardLayout;
