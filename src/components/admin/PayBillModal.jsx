import { useState } from "react";
import { toast } from "react-toastify";
import { payBill } from "../../services/billing.services";
import "../../style/modal.css";

const PayBillModal = ({ bill, onClose, onSuccess }) => {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("BANK");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);

  const remaining =
    bill.totalAmount - (bill.paidAmount || 0);

  const handlePay = async () => {
    if (!amount || Number(amount) <= 0) {
      toast.error("Enter valid amount");
      return;
    }

    if (Number(amount) > remaining) {
      toast.error("Amount exceeds remaining balance");
      return;
    }

    try {
      setLoading(true);
      await payBill(bill.id, {
        amount: Number(amount),
        mode,
        reference
      });
      toast.success("Payment recorded");
      onSuccess();
    } catch (e) {
      toast.error("Failed to record payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Pay Bill</h3>

        <p><b>Vendor:</b> {bill.vendor?.name}</p>
        <p><b>Total:</b> ₹{bill.totalAmount}</p>
        <p><b>Remaining:</b> ₹{remaining}</p>

        <input
          placeholder="Payment Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="BANK">Bank Transfer</option>
          <option value="CASH">Cash</option>
          <option value="CHEQUE">Cheque</option>
        </select>

        <input
          placeholder="Reference (optional)"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />

        <div className="modal-actions">
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="primary"
            disabled={loading}
            onClick={handlePay}
          >
            {loading ? "Processing..." : "Pay"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayBillModal;
