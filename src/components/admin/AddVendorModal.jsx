import { useState } from "react";
import { createVendor } from "../../services/vendor.services";
import { toast } from "react-toastify";

const AddVendorModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    gstType: "UNREGISTERED",
    gstNumber: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name) {
      toast.error("Vendor name is required");
      return;
    }

    try {
      await createVendor(form);
      toast.success("Vendor created");
      onSuccess();
    } catch {
      toast.error("Failed to create vendor");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Vendor</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            name="name"
            placeholder="Vendor Name *"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <select
            name="gstType"
            value={form.gstType}
            onChange={handleChange}
          >
            <option value="UNREGISTERED">GST Unregistered</option>
            <option value="REGISTERED">GST Registered</option>
          </select>

          {form.gstType === "REGISTERED" && (
            <input
              name="gstNumber"
              placeholder="GST Number"
              value={form.gstNumber}
              onChange={handleChange}
            />
          )}

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVendorModal;
