import { useEffect, useState, useMemo } from "react";
import { getInvestmentsByProject } from "../../services/investment.services";
import { getProjects } from "../../services/admin.services";
import AddInvestmentModal from "../../components/admin/AddInvestmentModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

const Investments = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [investments, setInvestments] = useState([]);
  const [showModal, setShowModal] = useState(false);

  /* ================= LOAD PROJECTS ================= */
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await getProjects();

        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
          ? res.data
          : [];

        setProjects(list);
      } catch {
        toast.error("Failed to load projects");
        setProjects([]);
      }
    };

    loadProjects();
  }, []);

  /* ================= CURRENT PROJECT ================= */
  const selectedProject = useMemo(
    () => projects.find(p => p.id === Number(projectId)),
    [projects, projectId]
  );

  const isCompleted = selectedProject?.status === "COMPLETED";

  /* ================= LOAD INVESTMENTS ================= */
  useEffect(() => {
    if (!projectId) {
      setInvestments([]);
      return;
    }

    const loadInvestments = async () => {
      try {
        const res = await getInvestmentsByProject(Number(projectId));
        setInvestments(Array.isArray(res) ? res : []);
      } catch {
        toast.error("Failed to load investments");
        setInvestments([]);
      }
    };

    loadInvestments();
  }, [projectId]);

  const totalInvestment = investments.reduce(
    (sum, inv) => sum + inv.amount,
    0
  );

  return (
    <div className="dashboard-section">
      {/* ================= HEADER ================= */}
      <div
        className="section-header"
        style={{ display: "flex", alignItems: "center", gap: 12 }}
      >
        <h3 style={{ flex: 1 }}>Investments</h3>

        {/* PROJECT SELECT */}
        <select
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          style={{ minWidth: 240 }}
        >
          <option value="">Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.status})
            </option>
          ))}
        </select>

        {/* ADD INVESTMENT */}
        <button
          className="primary"
          disabled={!projectId || isCompleted}
          title={
            isCompleted
              ? "Cannot add investment. Project is completed."
              : ""
          }
          onClick={() => setShowModal(true)}
        >
          <FiPlus /> Add Investment
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Partner</th>
            <th>Project</th>
            <th style={{ textAlign: "right" }}>Amount</th>
          </tr>
        </thead>

        <tbody>
          {investments.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty">
                No investments found
              </td>
            </tr>
          ) : (
            investments.map(inv => (
              <tr key={inv.id}>
                <td>
                  {new Date(inv.createdAt).toLocaleDateString()}
                </td>
                <td>{inv.partner?.name}</td>
                <td>{inv.project?.name}</td>
                <td style={{ textAlign: "right" }}>
                  ₹{inv.amount.toLocaleString("en-IN")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ================= TOTAL ================= */}
      {investments.length > 0 && (
        <h4 style={{ textAlign: "right", marginTop: 12 }}>
          Total Investment: ₹{totalInvestment.toLocaleString("en-IN")}
        </h4>
      )}

      {/* ================= MODAL ================= */}
      {showModal && !isCompleted && (
        <AddInvestmentModal
          projectId={Number(projectId)}
          onClose={() => setShowModal(false)}
          onSuccess={() =>
            getInvestmentsByProject(Number(projectId)).then(res =>
              setInvestments(Array.isArray(res) ? res : [])
            )
          }
        />
      )}
    </div>
  );
};

export default Investments;
