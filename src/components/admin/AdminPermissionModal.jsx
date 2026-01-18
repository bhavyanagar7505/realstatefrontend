import { useState } from "react";
import { createPartner } from "../../services/partner.services";
import { toast } from "react-toastify";

import "../../style/modal.css";

const CreatePartnerModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    businessName: "",
    businessType: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      toast.error("Name, Email and Phone are required");
      return;
    }

    try {
      setLoading(true);
      await createPartner(form);
      toast.success("Partner created successfully");
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err?.message || "Failed to create partner");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Partner</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          {/* Name */}
          <label>Name *</label>
          <input
            name="name"
            placeholder="Partner name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <label>Email *</label>
          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* Phone */}
          <label>Phone *</label>
          <input
            name="phone"
            placeholder="Phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          {/* Address */}
          <label>Address</label>
          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          {/* Business Name */}
          <label>Business Name</label>
          <input
            name="businessName"
            placeholder="Business name"
            value={form.businessName}
            onChange={handleChange}
          />

          {/* Business Type */}
          <label>Business Type</label>
          <input
            name="businessType"
            placeholder="Business type"
            value={form.businessType}
            onChange={handleChange}
          />

          {/* Actions */}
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
              {loading ? "Creating..." : "Create Partner"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePartnerModal;
