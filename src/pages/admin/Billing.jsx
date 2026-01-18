import { useEffect, useState } from "react";
import { getProjects } from "../../services/admin.services";
import { getBillsByProject } from "../../services/billing.services";
import AddBillModal from "../../components/admin/AddBillModal";
import PayBillModal from "../../components/admin/PayBillModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

const Billing = () => {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [bills, setBills] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [payBill, setPayBill] = useState(null);

  /* LOAD PROJECTS */
  useEffect(() => {
    getProjects()
      .then((res) =>
        setProjects(Array.isArray(res) ? res : res?.data || [])
      )
      .catch(() => toast.error("Failed to load projects"));
  }, []);

  /* LOAD BILLS */
  useEffect(() => {
    if (!projectId) {
      setBills([]);
      return;
    }

    loadBills();
  }, [projectId]);

  const loadBills = async () => {
    try {
      const res = await getBillsByProject(projectId);
      setBills(Array.isArray(res) ? res : []);
    } catch {
      toast.error("Failed to load bills");
    }
  };

  return (
    <div className="dashboard-section">
      {/* HEADER */}
      <div
        className="section-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12
        }}
      >
        <h3>Billing</h3>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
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

          <button
            className="primary"
            onClick={() => setShowModal(true)}
            disabled={!projectId}
          >
            <FiPlus /> Add Bill
          </button>
        </div>
      </div>

      {/* TABLE */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Vendor</th>
            <th>Bill No</th>
            <th>Base</th>
            <th>GST</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bills.length === 0 ? (
            <tr>
              <td colSpan="10" className="empty">
                No bills found
              </td>
            </tr>
          ) : (
            bills.map((b) => {
              const paid = b.paidAmount || 0;
              const balance = b.totalAmount - paid;

              return (
                <tr key={b.id}>
                  <td>{new Date(b.createdAt).toLocaleDateString()}</td>
                  <td>{b.vendor?.name}</td>
                  <td>{b.billNumber || "-"}</td>
                  <td>₹{b.baseAmount.toLocaleString("en-IN")}</td>
                  <td>₹{b.gstAmount.toLocaleString("en-IN")}</td>
                  <td>₹{b.totalAmount.toLocaleString("en-IN")}</td>
                  <td>₹{paid.toLocaleString("en-IN")}</td>
                  <td>₹{balance.toLocaleString("en-IN")}</td>
                  <td>
                    <span className={`badge ${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    {b.status !== "PAID" ? (
                      <button
                        className="primary small"
                        onClick={() => setPayBill(b)}
                      >
                        Pay
                      </button>
                    ) : (
                      <span className="muted">—</span>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {/* ADD BILL MODAL */}
      {showModal && (
        <AddBillModal
          projectId={projectId}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            loadBills();
          }}
        />
      )}

      {/* PAY BILL MODAL */}
      {payBill && (
        <PayBillModal
          bill={payBill}
          onClose={() => setPayBill(null)}
          onSuccess={() => {
            setPayBill(null);
            loadBills();
          }}
        />
      )}
    </div>
  );
};

export default Billing;
