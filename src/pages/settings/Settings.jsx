import { useEffect, useState } from "react";
import {
  getSuperAdminProfile,
  updateSuperAdminProfile,
  changeSuperAdminPassword
} from "../../services/superAdmin.services";
import { toast } from "react-toastify";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: ""
  });

  const loadProfile = async () => {
    const res = await getSuperAdminProfile();
    setProfile(res);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    await updateSuperAdminProfile(profile);
    toast.success("Profile updated");
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    await changeSuperAdminPassword(passwords);
    toast.success("Password changed");

    setPasswords({ currentPassword: "", newPassword: "" });
  };

  return (
    <div className="dashboard-section">
      <h3>My Profile</h3>

      {/* PROFILE */}
      <form onSubmit={handleProfileUpdate} className="admin-form">
        <input
          value={profile.name}
          onChange={(e) =>
            setProfile({ ...profile, name: e.target.value })
          }
          placeholder="Name"
        />

        <input
          value={profile.email}
          onChange={(e) =>
            setProfile({ ...profile, email: e.target.value })
          }
          placeholder="Email"
        />

        <button className="primary">Update Profile</button>
      </form>

      <hr />

      {/* PASSWORD */}
      <h3>Change Password</h3>

      <form onSubmit={handlePasswordChange} className="admin-form">
        <input
          type="password"
          placeholder="Current Password"
          value={passwords.currentPassword}
          onChange={(e) =>
            setPasswords({
              ...passwords,
              currentPassword: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="New Password"
          value={passwords.newPassword}
          onChange={(e) =>
            setPasswords({
              ...passwords,
              newPassword: e.target.value
            })
          }
        />

        <button className="primary">Change Password</button>
      </form>
    </div>
  );
};

export default Settings;
