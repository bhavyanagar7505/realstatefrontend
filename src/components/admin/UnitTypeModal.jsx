import { useEffect, useState } from "react";
import {
  getUnitTypes,
  createUnitType
} from "../../services/unit.services";
import { toast } from "react-toastify";

const UnitTypeModal = ({ onClose }) => {
  const [types, setTypes] = useState([]);
  const [name, setName] = useState("");

  const loadTypes = async () => {
    const data = await getUnitTypes();
    setTypes(data);
  };

  useEffect(() => {
    loadTypes();
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    await createUnitType({ name });
    toast.success("Unit type added");
    setName("");
    loadTypes();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Unit Types</h3>

        <div className="form-group">
          <input
            placeholder="Type name (e.g. 2 BHK)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        <ul>
          {types.map((t) => (
            <li key={t.id}>{t.name}</li>
          ))}
        </ul>

        <div className="modal-actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default UnitTypeModal;
