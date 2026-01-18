import { useEffect, useState } from "react";
import {
  assignAdminPermissions,
  getAdminPermissions
} from "../../services/superAdmin.services";
import MODULES from "../../constants/modules.constants";
import { toast } from "react-toastify";

const AdminPermissionModal = ({ admin, onClose }) => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPermissions = async () => {
      try {
        const dbPermissions = await getAdminPermissions(admin.id);

        const merged = Object.values(MODULES).map((module) => {
          const found = dbPermissions.find(
            (p) => p.module === module
          );

          return {
            module,
            canView: found?.canView || false,
            canCreate: found?.canCreate || false,
            canUpdate: found?.canUpdate || false,
            canDelete: found?.canDelete || false
          };
        });

        setPermissions(merged);
      } catch (err) {
        toast.error("Failed to load permissions");
      } finally {
        setLoading(false);
      }
    };

    loadPermissions();
  }, [admin.id]);

  const toggle = (index, key) => {
    const copy = [...permissions];
    copy[index][key] = !copy[index][key];
    setPermissions(copy);
  };

  const handleSave = async () => {
    await assignAdminPermissions(admin.id, permissions);
    toast.success("Permissions updated");
    onClose();
  };

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal">Loading permissions...</div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal large">
        <h3>Permissions – {admin.name}</h3>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Module</th>
              <th>View</th>
              <th>Create</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {permissions.map((p, i) => (
              <tr key={p.module}>
                <td>{p.module}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={p.canView}
                    onChange={() => toggle(i, "canView")}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={p.canCreate}
                    onChange={() => toggle(i, "canCreate")}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={p.canUpdate}
                    onChange={() => toggle(i, "canUpdate")}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={p.canDelete}
                    onChange={() => toggle(i, "canDelete")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSave}>
            Save Permissions
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPermissionModal;
