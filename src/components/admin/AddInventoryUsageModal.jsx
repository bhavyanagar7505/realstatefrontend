import { useState } from "react";
import { addInventoryUsage } from "../../services/inventory.services";
import { toast } from "react-toastify";

const AddInventoryUsageModal = ({
  items,
  projectId,
  onClose,
  onSuccess
}) => {
  const [itemId, setItemId] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async () => {
    try {
      await addInventoryUsage({
        projectId,
        itemId,
        quantity
      });
      toast.success("Inventory usage added");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to add usage");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Inventory Usage</h3>

        <select value={itemId} onChange={e => setItemId(e.target.value)}>
          <option value="">Select Item</option>
          {items.map(i => (
            <option key={i.id} value={i.id}>
              {i.name} ({i.unit})
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSubmit}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddInventoryUsageModal;
