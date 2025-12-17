import { Outlet } from "react-router-dom";
import AppHeader from "../components/common/AppHeader";

const AppLayout = ({ children }: any) => {
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col">
        <AppHeader />
        <main className="p-4 bg-gray-100 flex-1 overflow-auto">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
