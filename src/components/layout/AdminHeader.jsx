import { FiBell } from "react-icons/fi";
import { useEffect, useState } from "react";
import { getAdminProfile } from "../../services/admin.services";
import "../../style/header.css";

const AdminHeader = () => {
  const [name, setName] = useState("Loading...");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getAdminProfile();
        setName(res?.name || "Admin");
      } catch (err) {
        setName("Admin");
      }
    };

    loadProfile();
  }, []);

  return (
    <header className="header">
      <h2>Dashboard</h2>

      <div className="header-right">
        <FiBell className="notification-icon" />

        <div className="profile-name">
          Welcome, <strong>{name}</strong>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
