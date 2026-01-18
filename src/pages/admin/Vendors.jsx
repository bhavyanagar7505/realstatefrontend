import { useEffect, useState } from "react";
import { getVendors } from "../../services/vendor.services";
import AddVendorModal from "../../components/admin/AddVendorModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

import "../../style/dashboard.css";

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await getVendors();
      setVendors(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load vendors");
      setVendors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3>Vendors</h3>

        <button
          className="primary"
          onClick={() => setShowModal(true)}
        >
          <FiPlus /> Add Vendor
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>GST</th>
              <th>Created On</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="empty">
                  Loading vendors...
                </td>
              </tr>
            ) : vendors.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">
                  No vendors found
                </td>
              </tr>
            ) : (
              vendors.map(v => (
                <tr key={v.id}>
                  <td>{v.name}</td>
                  <td>{v.phone || "-"}</td>
                  <td>
                    {v.gstNumber
                      ? `${v.gstNumber} (${v.gstType})`
                      : "N/A"}
                  </td>
                  <td>
                    {new Date(v.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ADD MODAL */}
      {showModal && (
        <AddVendorModal
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            loadVendors();
          }}
        />
      )}
    </div>
  );
};

export default Vendors;
