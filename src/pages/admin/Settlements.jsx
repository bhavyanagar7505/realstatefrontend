import { useEffect, useState } from "react";
import { getProjects } from "../../services/admin.services";
import {
  getSettlementSummary
} from "../../services/settlement.services";
import AddSettlementModal from "../../components/admin/AddSettlementModal";
import { toast } from "react-toastify";

const Settlements = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  /* LOAD PROJECTS */
  useEffect(() => {
    getProjects()
      .then((res) =>
        setProjects(Array.isArray(res) ? res : res?.data || [])
      )
      .catch(() => toast.error("Failed to load projects"));
  }, []);

  /* LOAD SETTLEMENT SUMMARY */
  useEffect(() => {
    if (!projectId) {
      setRows([]);
      return;
    }

    getSettlementSummary(projectId)
      .then((res) => setRows(Array.isArray(res) ? res : []))
      .catch(() =>
        toast.error("Bifurcation not locked or no data")
      );
  }, [projectId]);

  return (
    <div className="dashboard-section">
      <div
        className="section-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h3>Settlements</h3>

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

      {!projectId && <p>Select a project</p>}

      {rows.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Partner</th>
              <th>Payable</th>
              <th>Paid</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.partnerId}>
                <td>{r.partnerName}</td>

                <td>
                  ₹{Number(r.payableAmount || 0).toLocaleString("en-IN")}
                </td>

                <td>
                  ₹{Number(r.paidAmount || 0).toLocaleString("en-IN")}
                </td>

                <td>
                  ₹{Number(r.balanceAmount || 0).toLocaleString("en-IN")}
                </td>

                <td>{r.status}</td>

                <td>
                  {r.status !== "PAID" && (
                    <button
                      className="link"
                      onClick={() => setSelected(r)}
                    >
                      Pay
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ADD SETTLEMENT MODAL */}
      {selected && (
        <AddSettlementModal
          projectId={projectId}
          partner={selected}
          onClose={() => setSelected(null)}
          onSuccess={() =>
            getSettlementSummary(projectId).then(setRows)
          }
        />
      )}
    </div>
  );
};

export default Settlements;
