import { useEffect, useState } from "react";
import {
  getDashboardStats,
  getAdmins,
  getActiveRoles
} from "../../services/superAdmin.services";
import "../../style/dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(console.error);

    getAdmins()
      .then(res => setAdmins(res.data))
      .catch(console.error);

    getActiveRoles()
      .then(res => setRoles(res.data))
      .catch(console.error);
  }, []);

  if (!stats) {
    return <div style={{ padding: 20 }}>Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-wrapper">
      {/* ===== STATS CARDS ===== */}
      <div className="dashboard-cards">
        <div className="card blue">
          <h4>Total Admins</h4>
          <h2>{stats.totalAdmins}</h2>
        </div>

        <div className="card green">
          <h4>Active Admins</h4>
          <h2>{stats.activeAdmins}</h2>
        </div>

        <div className="card purple">
          <h4>Inactive Admins</h4>
          <h2>{stats.inactiveAdmins}</h2>
        </div>

        <div className="card orange">
          <h4>Total Roles</h4>
          <h2>{stats.totalRoles}</h2>
        </div>
      </div>

      {/* ===== ADMIN MANAGEMENT ===== */}
      <div className="dashboard-section">
        <h3>Admin Management</h3>

        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Created On</th>
              </tr>
            </thead>
            <tbody>
              {admins.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty">
                    No admins found
                  </td>
                </tr>
              ) : (
                admins.map(admin => (
                  <tr key={admin.id}>
                    <td>{admin.name}</td>
                    <td>{admin.email}</td>
                    <td>
                      <span className={`status ${admin.status.toLowerCase()}`}>
                        {admin.status}
                      </span>
                    </td>
                    <td>
                      {new Date(admin.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== ACTIVE ROLES ===== */}
      <div className="dashboard-section">
        <h3>Active Roles</h3>

        <div className="roles-grid">
          {roles.length === 0 ? (
            <p className="empty">No roles available</p>
          ) : (
            roles.map(role => (
              <div className="role-card" key={role.id}>
                <h4>{role.name}</h4>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
