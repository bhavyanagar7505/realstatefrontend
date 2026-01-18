import { useState } from "react";
import { addSettlement } from "../../services/settlement.services";
import { toast } from "react-toastify";

const AddSettlementModal = ({ projectId, partner, onClose, onSuccess }) => {
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!amount || amount <= 0) {
      toast.error("Invalid amount");
      return;
    }

    try {
      setLoading(true);
      await addSettlement(projectId, {
        partnerId: partner.partnerId,
        amount: Number(amount),
        notes
      });
      toast.success("Settlement recorded");
      onSuccess();
      onClose();
    } catch (e) {
      toast.error(e.message || "Failed to record settlement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Settle with {partner.partnerName}</h3>

        <input
          type="number"
          placeholder="Settlement Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button
            className="primary"
            disabled={loading}
            onClick={handleSubmit}
          >
            Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddSettlementModal;
