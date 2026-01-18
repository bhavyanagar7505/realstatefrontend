import { useEffect, useState } from "react";
import { createPartner } from "../../services/partner.services";
import { getProjects } from "../../services/admin.services";
import { toast } from "react-toastify";

const CreatePartnerModal = ({ onClose, onSuccess }) => {
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectId: "",
    investmentAmount: "",
    address: "",
    businessName: "",
    businessType: ""
  });

  const [loading, setLoading] = useState(false);

  /* ================= LOAD PROJECTS ================= */
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await getProjects();
        setProjects(Array.isArray(res) ? res : res?.data || []);
      } catch {
        toast.error("Failed to load projects");
      }
    };

    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.projectId) {
      toast.error("Name, Email, Phone and Project are required");
      return;
    }

    try {
      setLoading(true);

      await createPartner({
        ...form,
        projectId: Number(form.projectId),
        investmentAmount: Number(form.investmentAmount) || 0
      });

      toast.success("Partner created and assigned successfully");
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
        <h3>Create Partner</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            name="name"
            placeholder="Partner Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          {/* ✅ PROJECT DROPDOWN */}
          <select
            name="projectId"
            value={form.projectId}
            onChange={handleChange}
            required
          >
            <option value="">Select Project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* ✅ INVESTMENT
          <input
            name="investmentAmount"
            type="number"
            placeholder="Investment Amount (₹)"
            value={form.investmentAmount}
            onChange={handleChange}
          /> */}

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            name="businessName"
            placeholder="Business Name"
            value={form.businessName}
            onChange={handleChange}
          />

          <input
            name="businessType"
            placeholder="Business Type"
            value={form.businessType}
            onChange={handleChange}
          />

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>

            <button type="submit" className="primary" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePartnerModal;
