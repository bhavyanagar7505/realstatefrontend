import { useEffect, useState } from "react";
import { getProjects } from "../../services/admin.services";
import {
  generateBifurcation,
  getBifurcation,
  lockBifurcation
} from "../../services/bifurcation.services";
import { toast } from "react-toastify";

const Bifurcation = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  /* LOAD PROJECTS */
  useEffect(() => {
    getProjects()
      .then((res) =>
        setProjects(Array.isArray(res) ? res : res?.data || [])
      )
      .catch(() => toast.error("Failed to load projects"));
  }, []);

  /* LOAD BIFURCATION */
  useEffect(() => {
    if (!projectId) {
      setData(null);
      return;
    }

    getBifurcation(projectId)
      .then((res) => (res?.id ? setData(res) : setData(null)))
      .catch(() => setData(null));
  }, [projectId]);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const res = await generateBifurcation(projectId);
      setData(res);
      toast.success("Bifurcation generated");
    } catch (e) {
      toast.error(
        e?.message || "Bifurcation can be generated only after revenue"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLock = async () => {
    try {
      await lockBifurcation(projectId);
      toast.success("Bifurcation locked");
      const refreshed = await getBifurcation(projectId);
      setData(refreshed);
    } catch (e) {
      toast.error(
        e?.message || "Cannot lock bifurcation before revenue"
      );
    }
  };

  return (
    <div className="dashboard-section">
      {/* HEADER */}
      <div
        className="section-header"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <h3>Bifurcation</h3>

        <select
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
        >
          <option value="">Select Project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {!projectId && <p>Select a project to continue</p>}

      {/* GENERATE */}
      {projectId && !data && (
        <>
          <button
            className="primary"
            disabled={loading}
            onClick={handleGenerate}
          >
            {loading ? "Generating..." : "Generate Bifurcation"}
          </button>

          <p style={{ color: "red", marginTop: 8 }}>
            Bifurcation can be generated only after revenue is recorded.
          </p>
        </>
      )}

      {/* DATA VIEW */}
      {data && (
        <>
          {/* SUMMARY */}
          <div className="summary-cards">
            <div>
              <b>Total Investment:</b> ₹
              {Number(data.totalInvestment).toLocaleString("en-IN")}
            </div>
            <div>
              <b>Total Cost:</b> ₹
              {Number(data.totalCost).toLocaleString("en-IN")}
            </div>
            <div>
              <b>Profit / Loss:</b> ₹
              {Number(data.profitOrLoss).toLocaleString("en-IN")}
            </div>
          </div>

          {/* PARTNERS */}
          {Array.isArray(data.partners) && data.partners.length > 0 ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Partner</th>
                  <th>Investment</th>
                  <th>Ownership %</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {data.partners.map((p) => (
                  <tr key={p.id}>
                    <td>{p.partner?.name}</td>
                    <td>
                      ₹
                      {Number(p.investmentAmount).toLocaleString(
                        "en-IN"
                      )}
                    </td>
                    <td>{p.ownershipPercent}%</td>
                    <td>
                      ₹
                      {Number(p.shareAmount).toLocaleString(
                        "en-IN"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No partner bifurcation data available.</p>
          )}

          {/* LOCK */}
          {!data.locked && data.totalRevenue > 0 && (
            <button className="danger" onClick={handleLock}>
              Lock Bifurcation
            </button>
          )}

          {!data.locked && data.totalRevenue === 0 && (
            <p style={{ color: "red" }}>
              Cannot lock bifurcation before revenue.
            </p>
          )}

          {data.locked && (
            <p>
              <b>Bifurcation Locked</b>
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Bifurcation;
