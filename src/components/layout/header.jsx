import { FiBell } from "react-icons/fi";
import { useEffect, useState } from "react";
import { getSuperAdminProfile } from "../../services/superAdmin.services";
import "../../style/header.css";

const Header = () => {
  const [name, setName] = useState("Loading...");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getSuperAdminProfile();
        setName(profile.name || "Super Admin");
      } catch (err) {
        setName("Super Admin");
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

export default Header;
