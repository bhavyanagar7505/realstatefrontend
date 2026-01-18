import { useEffect, useState } from "react";
import { getAdminDashboardStats } from "../../../services/admin.services";
import "../../../style/dashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getAdminDashboardStats()
      .then(data => {
        console.log("Dashboard stats:", data);
        setStats(data);
      })
      .catch(err => {
        console.error("Dashboard error:", err);
        setStats({});
      });
  }, []);

  if (!stats) {
    return <div style={{ padding: 20 }}>Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-cards">

        <div className="card blue">
          <h4>Total Projects</h4>
          <h2>{stats.totalProjects ?? 0}</h2>
        </div>

        <div className="card green">
          <h4>Total Units</h4>
          <h2>{stats.totalUnits ?? 0}</h2>
        </div>

        <div className="card purple">
          <h4>Total Partners</h4>
          <h2>{stats.totalPartners ?? 0}</h2>
        </div>

        <div className="card orange">
          <h4>Total Investments</h4>
          <h2>{stats.totalInvestments ?? 0}</h2>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
