import { useEffect, useState } from "react";
import {
  createAdmin,
  updateAdmin
} from "../../services/superAdmin.services";
import { toast } from "react-toastify";

const CreateAdminModal = ({ onClose, onSuccess, admin }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    profession: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zipCode: ""
  });

  const [loading, setLoading] = useState(false);

  /* ================= PREFILL FOR EDIT ================= */
  useEffect(() => {
    if (admin) {
      setForm({
        ...admin,
        password: "" // password not editable here
      });
    }
  }, [admin]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!admin && form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      if (admin) {
        await updateAdmin(admin.id, form);
        toast.success("Admin updated successfully");
      } else {
        await createAdmin(form);
        toast.success("Admin created successfully");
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
        <h3>{admin ? "Edit Admin" : "Create Admin"}</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={!!admin}
          />

          {!admin && (
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          )}

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="profession"
            placeholder="Profession"
            value={form.profession}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <input
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
          />

          <input
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
          />

          <input
            name="zipCode"
            placeholder="Zip Code"
            value={form.zipCode}
            onChange={handleChange}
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
                ? admin
                  ? "Updating..."
                  : "Creating..."
                : admin
                ? "Update"
                : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAdminModal;
