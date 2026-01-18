import { useEffect, useState } from "react";
import {
  getProjectFields,
  createProjectField
} from "../../services/admin.services";
import { toast } from "react-toastify";

const ProjectFieldsModal = ({ onClose }) => {
  const [fields, setFields] = useState([]);
  const [form, setForm] = useState({
    name: "",
    fieldType: "TEXT",
    category: "GENERAL",
    required: false
  });

  const loadFields = async () => {
    const data = await getProjectFields();
    setFields(data || []);
  };

  useEffect(() => {
    loadFields();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProjectField(form);
      toast.success("Field added");
      setForm({ name: "", fieldType: "TEXT", category: "GENERAL", required: false });
      loadFields();
    } catch {
      toast.error("Failed to add field");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Manage Project Fields</h3>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            placeholder="Field name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <select
            value={form.fieldType}
            onChange={e => setForm({ ...form, fieldType: e.target.value })}
          >
            <option value="TEXT">Text</option>
            <option value="NUMBER">Number</option>
            <option value="BOOLEAN">Checkbox</option>
            <option value="DATE">Date</option>
          </select>

          <select
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
          >
            <option value="GENERAL">General</option>
            <option value="COMPLIANCE">Compliance</option>
          </select>

          <label>
            <input
              type="checkbox"
              checked={form.required}
              onChange={e => setForm({ ...form, required: e.target.checked })}
            />
            Required
          </label>

          <button className="primary">Add Field</button>
        </form>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Category</th>
              <th>Required</th>
            </tr>
          </thead>
          <tbody>
            {fields.map(f => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.fieldType}</td>
                <td>{f.category}</td>
                <td>{f.required ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="modal-actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectFieldsModal;
