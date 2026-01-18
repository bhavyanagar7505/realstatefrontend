import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import ProtectedRoute from "./components/layout/ProtectedRoute";

import SuperAdminLayout from "./components/layout/SuperAdminLayout";
import AdminLayout from "./components/layout/AdminLayout";

/* ===== SUPER ADMIN PAGES ===== */
import Dashboard from "./pages/dashboard/Dashboard";
import Admins from "./pages/admin/Admins";
import Roles from "./pages/admin/Roles";
import Settings from "./pages/settings/Settings";

/* ===== ADMIN PAGES ===== */
import AdminDashboard from "./pages/admin/dashboard/AdminDashboard";
import Projects from "./pages/projects/Projects";
import Units from "./pages/admin/units";
import Partners from "./pages/admin/Partners";
import Investments from "./pages/admin/Investments";
import Inventory from "./pages/admin/Inventory";
import Vendors from "./pages/admin/Vendors";
import Billing from "./pages/admin/Billing";
import Bifurcation from "./pages/admin/Bifurcation";
import Settlements from "./pages/admin/Settlements";

import { isAuthenticated, getUserRole } from "./utils/auth.guard";

function App() {
  return (
    <Routes>
      {/* ===== ROOT REDIRECT ===== */}
      <Route
        path="/"
        element={
          isAuthenticated() ? (
            getUserRole() === "SUPER_ADMIN" ? (
              <Navigate to="/super-admin/dashboard" replace />
            ) : (
              <Navigate to="/admin/dashboard" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* ===== LOGIN ===== */}
      <Route path="/login" element={<Login />} />

      {/* ===== PROTECTED ROUTES ===== */}
      <Route element={<ProtectedRoute />}>
        {/* ===== SUPER ADMIN ===== */}
        <Route path="/super-admin" element={<SuperAdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admins" element={<Admins />} />
          <Route path="roles" element={<Roles />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ===== ADMIN ===== */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />

          {/* ===== CORE MODULES ===== */}
          <Route path="projects" element={<Projects />} />
          <Route path="units" element={<Units />} />
          <Route path="partners" element={<Partners />} />
          <Route path="investments" element={<Investments />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="billing" element={<Billing />} />
          <Route path="bifurcation" element={<Bifurcation />} />
          <Route path="settlements" element={<Settlements />} />

        </Route>
      </Route>
    </Routes>
  );
}

export default App;
