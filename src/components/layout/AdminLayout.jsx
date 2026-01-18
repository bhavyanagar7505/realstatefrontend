import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "../../style/dashboard.css";

const AdminLayout = () => {
  return (
    <div className="layout">
      <AdminSidebar />

      <div className="main-content">
        <AdminHeader />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
