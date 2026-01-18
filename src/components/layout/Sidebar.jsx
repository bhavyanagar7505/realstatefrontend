import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiMenu,
  FiHome,
  FiUsers,
  FiShield,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { removeToken } from "../../utils/token.utils";
import { toast } from "react-toastify";
import "../../style/sidebar.css";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    removeToken();
    toast.success("Logged out");
    navigate("/login", { replace: true });
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-top">
        <span className="logo">Super Admin CRM</span>

        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          <FiMenu />
        </button>
      </div>

      <nav className="menu">
        <a
          className={isActive("/super-admin/dashboard") ? "active" : ""}
          onClick={() => navigate("/super-admin/dashboard")}
        >
          <FiHome className="icon" />
          <span>Dashboard</span>
        </a>

        <a
          className={isActive("/super-admin/admins") ? "active" : ""}
          onClick={() => navigate("/super-admin/admins")}
        >
          <FiUsers className="icon" />
          <span>Admins</span>
        </a>

        <a
          className={isActive("/super-admin/roles") ? "active" : ""}
          onClick={() => navigate("/super-admin/roles")}
        >
          <FiShield className="icon" />
          <span>Roles</span>
        </a>

        <a
          className={isActive("/super-admin/settings") ? "active" : ""}
          onClick={() => navigate("/super-admin/settings")}
        >
          <FiSettings className="icon" />
          <span>Settings</span>
        </a>
      </nav>

      <div className="sidebar-bottom">
        <button className="logout" onClick={handleLogout}>
          <FiLogOut className="icon" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
