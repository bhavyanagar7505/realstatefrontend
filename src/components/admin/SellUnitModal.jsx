import { useState } from "react";
import { toast } from "react-toastify";
import { sellUnit } from "../../services/revenue.services";
import "../../style/modal.css";

const SellUnitModal = ({ unit, projectId, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    address: "",
    salePrice: unit.sellingPrice,
    bookingAmount: "",
    paymentMode: "BANK_TRANSFER",
    reference: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.customerName || !form.phone || !form.bookingAmount) {
      toast.error("Please fill required fields");
      return;
    }

    if (Number(form.bookingAmount) <= 0) {
      toast.error("Booking amount must be greater than 0");
      return;
    }

    try {
      setLoading(true);

      await sellUnit({
        projectId,
        unitId: unit.id,
        salePrice: Number(form.salePrice),
        bookingAmount: Number(form.bookingAmount),
        paymentMode: form.paymentMode,
        paymentReference: form.reference || null,
        customer: {
          name: form.customerName,
          phone: form.phone,
          email: form.email || null,
          address: form.address || null
        }
      });

      toast.success("Unit sold successfully");
      onSuccess();
      onClose();
    } catch (e) {
      toast.error(e?.message || "Failed to sell unit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Sell Unit – {unit.unitNumber}</h3>

        {/* CUSTOMER */}
        <h4>Customer Details</h4>
        <input
          name="customerName"
          placeholder="Customer Name *"
          value={form.customerName}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone *"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        {/* SALE */}
        <h4>Sale Details</h4>
        <input
          value={`₹${Number(form.salePrice).toLocaleString("en-IN")}`}
          disabled
        />

        {/* PAYMENT */}
        <h4>Booking Payment</h4>
        <input
          name="bookingAmount"
          placeholder="Booking Amount *"
          value={form.bookingAmount}
          onChange={handleChange}
        />
        <select
          name="paymentMode"
          value={form.paymentMode}
          onChange={handleChange}
        >
          <option value="BANK_TRANSFER">Bank Transfer</option>
          <option value="CASH">Cash</option>
          <option value="CHEQUE">Cheque</option>
        </select>
        <input
          name="reference"
          placeholder="Payment Reference"
          value={form.reference}
          onChange={handleChange}
        />

        {/* ACTIONS */}
        <div className="modal-actions">
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="primary"
            disabled={loading}
            onClick={handleSubmit}
          >
            {loading ? "Processing..." : "Sell Unit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellUnitModal;
