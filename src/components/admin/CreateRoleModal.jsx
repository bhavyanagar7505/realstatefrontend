import { useEffect, useState } from "react";
import {
  createRole,
  updateRole
} from "../../services/superAdmin.services";
import { toast } from "react-toastify";

const CreateRoleModal = ({ onClose, onSuccess, role }) => {
  const [form, setForm] = useState({
    name: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (role) {
      setForm({
        name: role.name || "",
        description: role.description || ""
      });
    }
  }, [role]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (role) {
        await updateRole(role.id, form);
        toast.success("Role updated successfully");
      } else {
        await createRole(form);
        toast.success("Role created successfully");
      }

      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{role ? "Edit Role" : "Create Role"}</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            name="name"
            placeholder="Role Name"
            value={form.name}
            onChange={handleChange}
            required
            disabled={!!role}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows="3"
          />

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary"
              disabled={loading}
            >
              {loading
                ? role
                  ? "Updating..."
                  : "Creating..."
                : role
                ? "Update"
                : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRoleModal;
