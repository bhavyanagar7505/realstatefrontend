import { useEffect, useState } from "react";
import {
  createUnit,
  updateUnit,
  getUnitTypes
} from "../../services/unit.services";
import { toast } from "react-toastify";

const CreateUnitModal = ({ projectId, unit, onClose, onSuccess }) => {
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({
    unitNumber: "",
    unitTypeId: "",
    baseCost: "",
    sellingPrice: "",
    status: "AVAILABLE"
  });

  useEffect(() => {
    getUnitTypes().then(setTypes);
  }, []);

  useEffect(() => {
    if (unit) {
      setForm({
        unitNumber: unit.unitNumber,
        unitTypeId: unit.unitTypeId,
        baseCost: unit.baseCost,
        sellingPrice: unit.sellingPrice,
        status: unit.status
      });
    }
  }, [unit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        projectId,
        unitTypeId: Number(form.unitTypeId)
      };

      unit
        ? await updateUnit(unit.id, payload)
        : await createUnit(payload);

      toast.success(unit ? "Unit updated" : "Unit created");
      onSuccess();
      onClose();
    } catch {
      toast.error("Failed to save unit");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{unit ? "Edit Unit" : "Add Unit"}</h3>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Unit Number"
            value={form.unitNumber}
            onChange={e => setForm({ ...form, unitNumber: e.target.value })}
            required
          />

          <select
            value={form.unitTypeId}
            onChange={e => setForm({ ...form, unitTypeId: e.target.value })}
            required
          >
            <option value="">Select Unit Type</option>
            {types.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <input type="number" placeholder="Base Cost"
            value={form.baseCost}
            onChange={e => setForm({ ...form, baseCost: e.target.value })}
          />

          <input type="number" placeholder="Selling Price"
            value={form.sellingPrice}
            onChange={e => setForm({ ...form, sellingPrice: e.target.value })}
          />

          <select
            value={form.status}
            disabled={unit?.status === "SOLD"}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <option value="AVAILABLE">Available</option>
            <option value="SOLD">Sold</option>
          </select>

          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button className="primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUnitModal;
