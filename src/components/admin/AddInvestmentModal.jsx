import { useEffect, useState } from "react";
import { addInvestment } from "../../services/investment.services";
import { getPartners } from "../../services/partner.services";
import { getProjects } from "../../services/admin.services";
import { toast } from "react-toastify";

const AddInvestmentModal = ({ onClose, onSuccess }) => {
  const [partners, setPartners] = useState([]);
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    partnerId: "",
    projectId: "",
    amount: "",
    notes: ""
  });

  const [loading, setLoading] = useState(false);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    const loadData = async () => {
      try {
        const partnersRes = await getPartners();
        const projectsRes = await getProjects();

        const partnersList = Array.isArray(partnersRes)
          ? partnersRes
          : Array.isArray(partnersRes?.data)
          ? partnersRes.data
          : [];

        const projectsList = Array.isArray(projectsRes)
          ? projectsRes
          : Array.isArray(projectsRes?.data)
          ? projectsRes.data
          : [];

        setPartners(partnersList);
        setProjects(projectsList);
      } catch {
        toast.error("Failed to load data");
        setPartners([]);
        setProjects([]);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.partnerId || !form.projectId || !form.amount) {
      toast.error("Partner, Project and Amount are required");
      return;
    }

    try {
      setLoading(true);

      await addInvestment({
        partnerId: Number(form.partnerId),
        projectId: Number(form.projectId),
        amount: Number(form.amount),
        notes: form.notes
      });

      toast.success("Investment added successfully");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to add investment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Investment</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          {/* PROJECT */}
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

          {/* PARTNER */}
          <select
            name="partnerId"
            value={form.partnerId}
            onChange={handleChange}
            required
          >
            <option value="">Select Partner</option>
            {partners.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* AMOUNT */}
          <input
            name="amount"
            type="number"
            placeholder="Investment Amount (₹)"
            value={form.amount}
            onChange={handleChange}
            required
          />

          {/* NOTES */}
          <textarea
            name="notes"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={handleChange}
          />

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="primary" disabled={loading}>
              {loading ? "Saving..." : "Add Investment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddInvestmentModal;
