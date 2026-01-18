import { useEffect, useRef, useState } from "react";
import {
  createProject,
  updateProject,
  getProjectFields
} from "../../services/admin.services";
import { toast } from "react-toastify";

const initialState = {
  name: "",
  location: "",
  totalValuation: "",
  landCost: "",
  infrastructureCost: "",
  startDate: "",
  expectedCompletion: "",
  possessionDate: "",
  status: "PLANNING"
};

const CreateProjectModal = ({ project, onClose, onSuccess }) => {
  const [form, setForm] = useState(initialState);
  const [fields, setFields] = useState([]);
  const [fieldValues, setFieldValues] = useState({});
  const [loading, setLoading] = useState(false);

  // 🔒 STRICTMODE SAFE GUARDS
  const loadedRef = useRef(false);
  const submittingRef = useRef(false);

  /* ================= LOAD DYNAMIC FIELDS ================= */
  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    getProjectFields()
      .then(setFields)
      .catch(() => toast.error("Failed to load project fields"));
  }, []);

  /* ================= EDIT MODE ================= */
  useEffect(() => {
    if (!project) return;

    setForm({
      ...project,
      startDate: project.startDate?.slice(0, 10),
      possessionDate: project.possessionDate?.slice(0, 10)
    });

    if (project.fields) {
      const map = {};
      project.fields.forEach((f) => {
        map[f.fieldId] = f.value;
      });
      setFieldValues(map);
    }
  }, [project]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleFieldChange = (fieldId, value) => {
    setFieldValues((p) => ({ ...p, [fieldId]: value }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 PERMANENT DOUBLE-SUBMIT BLOCK
    if (submittingRef.current) return;
    submittingRef.current = true;
    setLoading(true);

    try {
      const payload = {
        ...form,
        fieldValues: Object.entries(fieldValues).map(
          ([fieldId, value]) => ({
            fieldId: Number(fieldId),
            value
          })
        )
      };

      if (project) {
        await updateProject(project.id, payload);
        toast.success("Project updated");
      } else {
        await createProject(payload);
        toast.success("Project created");
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save project");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const generalFields = fields.filter((f) => f.category === "GENERAL");
  const complianceFields = fields.filter((f) => f.category === "COMPLIANCE");

  return (
    <div className="modal-overlay">
      <div className="modal large">
        <h3>{project ? "Edit Project" : "Add Project"}</h3>

        <form onSubmit={handleSubmit} className="modal-form">
          <input name="name" placeholder="Project Name" value={form.name} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />

          <input type="number" name="totalValuation" placeholder="Total Valuation" value={form.totalValuation} onChange={handleChange} />
          <input type="number" name="landCost" placeholder="Land Cost" value={form.landCost} onChange={handleChange} />
          <input type="number" name="infrastructureCost" placeholder="Infrastructure Cost" value={form.infrastructureCost} onChange={handleChange} />

          <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
          <input type="number" name="expectedCompletion" placeholder="Completion (months)" value={form.expectedCompletion} onChange={handleChange} />
          <input type="date" name="possessionDate" value={form.possessionDate} onChange={handleChange} />

          <select name="status" value={form.status} onChange={handleChange}>
            <option value="PLANNING">Planning</option>
            <option value="ONGOING">Ongoing</option>
            <option value="COMPLETED">Completed</option>
          </select>

          {generalFields.length > 0 && <h4>Additional Details</h4>}
          {generalFields.map((f) => (
            <input key={f.id} value={fieldValues[f.id] || ""} onChange={(e) => handleFieldChange(f.id, e.target.value)} />
          ))}

          {complianceFields.length > 0 && <h4>Compliance</h4>}
          {complianceFields.map((f) => (
            <label key={f.id}>
              <input type="checkbox" checked={fieldValues[f.id] === "true"} onChange={(e) => handleFieldChange(f.id, e.target.checked.toString())} />
              {f.name}
            </label>
          ))}

          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>Cancel</button>
            <button type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;
