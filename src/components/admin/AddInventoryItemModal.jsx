import { useState } from "react";
import { createInventoryItem } from "../../services/inventory.services";
import { toast } from "react-toastify";

const AddInventoryItemModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    unit: "BAGS",
    rate: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createInventoryItem(form);
      toast.success("Item added");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to add item");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Inventory Item</h3>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            placeholder="Item Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <select
            value={form.unit}
            onChange={e => setForm({ ...form, unit: e.target.value })}
          >
            <option value="BAGS">Bags</option>
            <option value="TONS">Tons</option>
            <option value="PIECES">Pieces</option>
            <option value="KG">Kg</option>
            <option value="LITERS">Liters</option>
          </select>

          <input
            type="number"
            placeholder="Rate per unit"
            value={form.rate}
            onChange={e => setForm({ ...form, rate: e.target.value })}
            required
          />

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddInventoryItemModal;
