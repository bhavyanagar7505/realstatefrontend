import { useEffect, useState } from "react";
import { getInventoryItems, getProjectInventory } from "../../services/inventory.services";
import { getProjects } from "../../services/admin.services";
import AddInventoryItemModal from "../../components/admin/AddInventoryItemModal";
import AddInventoryUsageModal from "../../components/admin/AddInventoryUsageModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [usages, setUsages] = useState([]);

  const [showItemModal, setShowItemModal] = useState(false);
  const [showUsageModal, setShowUsageModal] = useState(false);

  /* LOAD ITEMS */
  useEffect(() => {
    getInventoryItems()
      .then(res => setItems(Array.isArray(res) ? res : []))
      .catch(() => toast.error("Failed to load inventory items"));
  }, []);

  /* LOAD PROJECTS */
  useEffect(() => {
    getProjects()
      .then(res =>
        setProjects(Array.isArray(res) ? res : res?.data || [])
      )
      .catch(() => toast.error("Failed to load projects"));
  }, []);

  /* LOAD PROJECT INVENTORY */
  useEffect(() => {
    if (!projectId) {
      setUsages([]);
      return;
    }

    getProjectInventory(Number(projectId))
      .then(res => setUsages(Array.isArray(res) ? res : []))
      .catch(() => toast.error("Failed to load inventory usage"));
  }, [projectId]);

  const totalCost = usages.reduce((s, u) => s + u.cost, 0);

  return (
    <div className="dashboard-section">
      <div className="section-header" style={{ display: "flex", gap: 12 }}>
        <h3 style={{ flex: 1 }}>Inventory</h3>

        <select
          value={projectId}
          onChange={e => setProjectId(e.target.value)}
        >
          <option value="">Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <button className="primary" onClick={() => setShowItemModal(true)}>
          <FiPlus /> Add Item
        </button>

        <button
          className="primary"
          disabled={!projectId}
          onClick={() => setShowUsageModal(true)}
        >
          <FiPlus /> Add Usage
        </button>
      </div>

      {/* INVENTORY USAGE TABLE */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th style={{ textAlign: "right" }}>Cost</th>
          </tr>
        </thead>

        <tbody>
          {usages.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                No inventory usage found
              </td>
            </tr>
          ) : (
            usages.map(u => (
              <tr key={u.id}>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>{u.item.name}</td>
                <td>{u.quantity}</td>
                <td>{u.item.unit}</td>
                <td style={{ textAlign: "right" }}>
                  ₹{u.cost.toLocaleString("en-IN")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {usages.length > 0 && (
        <h4 style={{ textAlign: "right", marginTop: 12 }}>
          Total Inventory Cost: ₹{totalCost.toLocaleString("en-IN")}
        </h4>
      )}

      {/* MODALS */}
      {showItemModal && (
        <AddInventoryItemModal
          onClose={() => setShowItemModal(false)}
          onSuccess={() =>
            getInventoryItems().then(res =>
              setItems(Array.isArray(res) ? res : [])
            )
          }
        />
      )}

      {showUsageModal && (
        <AddInventoryUsageModal
          items={items}
          projectId={Number(projectId)}
          onClose={() => setShowUsageModal(false)}
          onSuccess={() =>
            getProjectInventory(Number(projectId)).then(res =>
              setUsages(Array.isArray(res) ? res : [])
            )
          }
        />
      )}
    </div>
  );
};

export default Inventory;
