import { useEffect, useState } from "react";
import { getUnitsByProject } from "../../services/unit.services";
import { getProjects } from "../../services/admin.services";
import CreateUnitModal from "../../components/admin/CreateUnitModal";
import UnitTypeModal from "../../components/admin/UnitTypeModal";
import SellUnitModal from "../../components/admin/SellUnitModal";
import { FiPlus, FiSettings } from "react-icons/fi";
import { toast } from "react-toastify";

import "../../style/dashboard.css";
import "../../style/modal.css";

const Units = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [projectName, setProjectName] = useState("");

  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showUnitModal, setShowUnitModal] = useState(false);
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [sellUnit, setSellUnit] = useState(null); // 👈 for selling

  /* LOAD PROJECTS */
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await getProjects();
        const projectList = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
          ? res.data
          : [];

        if (!projectList.length) throw new Error("No projects found");

        setProjects(projectList);
        setProjectId(projectList[0].id);
        setProjectName(projectList[0].name);
      } catch (err) {
        toast.error(err.message || "Failed to load projects");
      }
    };

    loadProjects();
  }, []);

  /* LOAD UNITS */
  useEffect(() => {
    if (projectId) loadUnits();
  }, [projectId]);

  const loadUnits = async () => {
    try {
      setLoading(true);
      const data = await getUnitsByProject(projectId);
      setUnits(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load units");
      setUnits([]);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectChange = (e) => {
    const selected = projects.find(p => p.id === Number(e.target.value));
    setProjectId(selected.id);
    setProjectName(selected.name);
  };

  return (
    <div className="dashboard-section">
      {/* HEADER */}
      <div className="section-header">
        <h3>Units</h3>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="project-switcher">
            <span className="muted">Project:</span>
            <select value={projectId} onChange={handleProjectChange}>
              {projects.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            className="secondary"
            disabled={!projectId}
            onClick={() => setShowTypeModal(true)}
          >
            <FiSettings /> Unit Types
          </button>

          <button
            className="primary"
            disabled={!projectId}
            onClick={() => setShowUnitModal(true)}
          >
            <FiPlus /> Add Unit
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Unit No</th>
              <th>Type</th>
              <th>Base Cost</th>
              <th>Selling Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="empty">Loading units...</td></tr>
            ) : units.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty">
                  No units found for {projectName}
                </td>
              </tr>
            ) : (
              units.map((u) => (
                <tr key={u.id}>
                  <td>{u.unitNumber}</td>
                  <td>{u.unitType?.name}</td>
                  <td>₹{u.baseCost.toLocaleString("en-IN")}</td>
                  <td>₹{u.sellingPrice.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`badge ${u.status.toLowerCase()}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>
                    {u.status === "AVAILABLE" ? (
                      <button
                        className="primary small"
                        onClick={() => setSellUnit(u)}
                      >
                        Sell
                      </button>
                    ) : (
                      <span className="muted">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODALS */}
      {showUnitModal && (
        <CreateUnitModal
          projectId={projectId}
          onClose={() => setShowUnitModal(false)}
          onSuccess={loadUnits}
        />
      )}

      {showTypeModal && (
        <UnitTypeModal onClose={() => setShowTypeModal(false)} />
      )}

      {sellUnit && (
        <SellUnitModal
          unit={sellUnit}
          projectId={projectId}
          onClose={() => setSellUnit(null)}
          onSuccess={() => {
            setSellUnit(null);
            loadUnits();
          }}
        />
      )}
    </div>
  );
};

export default Units;
