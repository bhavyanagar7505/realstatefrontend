import { useEffect, useState } from "react";
import { createBill } from "../../services/billing.services";
import { getVendors } from "../../services/vendor.services";
import { toast } from "react-toastify";

const AddBillModal = ({ projectId, onClose, onSuccess }) => {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({
    vendorId: "",
    billNumber: "",
    baseAmount: "",
    gstAmount: "",
    notes: ""
  });

  useEffect(() => {
    getVendors()
      .then((res) => setVendors(Array.isArray(res) ? res : []))
      .catch(() => toast.error("Failed to load vendors"));
  }, []);

  const submit = async () => {
    if (!projectId || !form.vendorId || !form.baseAmount) {
      toast.error("Required fields missing");
      return;
    }

    await createBill({
      ...form,
      projectId,
      baseAmount: Number(form.baseAmount),
      gstAmount: Number(form.gstAmount || 0)
    });

    toast.success("Bill added");
    onSuccess();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Bill</h3>

        <select
          value={form.vendorId}
          onChange={(e) =>
            setForm({ ...form, vendorId: e.target.value })
          }
        >
          <option value="">Select Vendor</option>
          {vendors.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Bill Number"
          value={form.billNumber}
          onChange={(e) =>
            setForm({ ...form, billNumber: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Base Amount"
          value={form.baseAmount}
          onChange={(e) =>
            setForm({ ...form, baseAmount: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="GST Amount (optional)"
          value={form.gstAmount}
          onChange={(e) =>
            setForm({ ...form, gstAmount: e.target.value })
          }
        />

        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
        />

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={submit}>
            Save Bill
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBillModal;
