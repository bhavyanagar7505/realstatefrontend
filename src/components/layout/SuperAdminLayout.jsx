import Sidebar from "./Sidebar";
import Header from "./header";
import { Outlet } from "react-router-dom";

const SuperAdminLayout = () => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default SuperAdminLayout;
