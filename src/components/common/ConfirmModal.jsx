const ConfirmModal = ({
  title = "Confirm Action",
  message,
  onConfirm,
  onCancel,
  loading = false
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{title}</h3>

        <p style={{ margin: "15px 0" }}>{message}</p>

        <div className="modal-actions">
          <button onClick={onCancel} disabled={loading}>
            Cancel
          </button>

          <button
            className="danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
