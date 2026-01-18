import { useEffect, useState } from "react";
import { getPartners } from "../../services/partner.services";
import AssignPartnerModal from "../../components/admin/AssignPartnerModal";
import CreatePartnerModal from "../../components/admin/CreatePartnerModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

import "../../style/dashboard.css";

const Partners = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedPartner, setSelectedPartner] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const loadPartners = async () => {
    try {
      setLoading(true);
      const data = await getPartners();
      setPartners(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load partners");
      setPartners([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPartners();
  }, []);

  const openAssignModal = (partner) => {
    setSelectedPartner(partner);
    setShowAssignModal(true);
  };

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3>Partners</h3>

        <button
          className="primary"
          onClick={() => setShowCreateModal(true)}
        >
          <FiPlus /> Add Partner
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Project</th>
              <th>Investment</th>
              <th>Ownership %</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="empty">
                  Loading partners...
                </td>
              </tr>
            ) : partners.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty">
                  No partners found
                </td>
              </tr>
            ) : (
              partners.map((partner) => (
                <tr key={partner.id}>
                  <td>{partner.name}</td>
                  <td>{partner.email}</td>
                  <td>{partner.phone}</td>
                  <td>{partner.status}</td>

                  {/* Project */}
                  <td>
                    {partner.projects?.[0]?.project?.name ?? "-"}
                  </td>

                  {/* Investment */}
                  <td>
                    {partner.projects?.[0]?.investmentAmount
                      ? partner.projects[0].investmentAmount.toLocaleString("en-IN")
                      : "-"}
                  </td>

                  {/* Ownership */}
                  <td>
                    {partner.projects?.[0]?.ownershipPercent
                      ? `${partner.projects[0].ownershipPercent}%`
                      : "-"}
                  </td>

                  <td>
                    <button
                      className="link"
                      onClick={() => openAssignModal(partner)}
                    >
                      Assign to Project
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <CreatePartnerModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            loadPartners();
          }}
        />
      )}

      {showAssignModal && selectedPartner && (
        <AssignPartnerModal
          partner={selectedPartner}
          onClose={() => {
            setShowAssignModal(false);
            setSelectedPartner(null);
          }}
          onSuccess={loadPartners}
        />
      )}
    </div>
  );
};

export default Partners;
