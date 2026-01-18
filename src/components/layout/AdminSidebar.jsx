import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiMenu,
  FiHome,
  FiLayers,
  FiGrid,
  FiUsers,
  FiTrendingUp,
  FiBox,
  FiTruck,
  FiFileText,
  FiShuffle,
  FiDollarSign,
  FiBarChart2,
  FiSettings,
  FiLogOut
} from "react-icons/fi";
import { removeToken } from "../../utils/token.utils";
import { hasPermission } from "../../utils/auth.guard";
import { toast } from "react-toastify";
import "../../style/sidebar.css";

const AdminSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    removeToken();
    toast.success("Logged out");
    navigate("/login", { replace: true });
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* ===== TOP ===== */}
      <div className="sidebar-top">
        <span className="logo">Admin CRM</span>

        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          <FiMenu />
        </button>
      </div>

      {/* ===== MENU ===== */}
      <nav className="menu">

        {hasPermission("DASHBOARD") && (
          <a
            className={isActive("/admin/dashboard") ? "active" : ""}
            onClick={() => navigate("/admin/dashboard")}
          >
            <FiHome className="icon" />
            <span>Dashboard</span>
          </a>
        )}

        {hasPermission("PROJECTS") && (
          <a
            className={isActive("/admin/projects") ? "active" : ""}
            onClick={() => navigate("/admin/projects")}
          >
            <FiLayers className="icon" />
            <span>Projects</span>
          </a>
        )}

        {hasPermission("UNITS") && (
          <a
            className={isActive("/admin/units") ? "active" : ""}
            onClick={() => navigate("/admin/units")}
          >
            <FiGrid className="icon" />
            <span>Units</span>
          </a>
        )}

        {hasPermission("PARTNERS") && (
          <a
            className={isActive("/admin/partners") ? "active" : ""}
            onClick={() => navigate("/admin/partners")}
          >
            <FiUsers className="icon" />
            <span>Partners</span>
          </a>
        )}

        {hasPermission("INVESTMENTS") && (
          <a
            className={isActive("/admin/investments") ? "active" : ""}
            onClick={() => navigate("/admin/investments")}
          >
            <FiTrendingUp className="icon" />
            <span>Investments</span>
          </a>
        )}

        {hasPermission("INVENTORY") && (
          <a
            className={isActive("/admin/inventory") ? "active" : ""}
            onClick={() => navigate("/admin/inventory")}
          >
            <FiBox className="icon" />
            <span>Inventory</span>
          </a>
        )}

        {hasPermission("VENDORS") && (
          <a
            className={isActive("/admin/vendors") ? "active" : ""}
            onClick={() => navigate("/admin/vendors")}
          >
            <FiTruck className="icon" />
            <span>Vendors</span>
          </a>
        )}

        {hasPermission("BILLING") && (
          <a
            className={isActive("/admin/billing") ? "active" : ""}
            onClick={() => navigate("/admin/billing")}
          >
            <FiFileText className="icon" />
            <span>Billing</span>
          </a>
        )}

        {hasPermission("BIFURCATION") && (
          <a
            className={isActive("/admin/bifurcation") ? "active" : ""}
            onClick={() => navigate("/admin/bifurcation")}
          >
            <FiShuffle className="icon" />
            <span>Bifurcation</span>
          </a>
        )}

        {hasPermission("SETTLEMENTS") && (
          <a
            className={isActive("/admin/settlements") ? "active" : ""}
            onClick={() => navigate("/admin/settlements")}
          >
            <FiDollarSign className="icon" />
            <span>Settlements</span>
          </a>
        )}

        {/* Settings is ALWAYS visible */}
        <a
          className={isActive("/admin/settings") ? "active" : ""}
          onClick={() => navigate("/admin/settings")}
        >
          <FiSettings className="icon" />
          <span>Settings</span>
        </a>

      </nav>

      {/* ===== BOTTOM ===== */}
      <div className="sidebar-bottom">
        <button className="logout" onClick={handleLogout}>
          <FiLogOut className="icon" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
