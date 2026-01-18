import { useEffect, useState } from "react";
import {
  getRolesPaginated,
  deleteRole
} from "../../services/superAdmin.services";
import CreateRoleModal from "../../components/admin/CreateRoleModal";
import ConfirmModal from "../../components/common/ConfirmModal";
import "../../style/dashboard.css";
import "../../style/modal.css";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [editRole, setEditRole] = useState(null);

  const [confirmData, setConfirmData] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const loadRoles = async (currentPage) => {
    try {
      setLoading(true);
      setError(null);

      const res = await getRolesPaginated(currentPage, 10);
      setRoles(Array.isArray(res?.data) ? res.data : []);
      setPagination(res?.pagination || { page: 1, totalPages: 1 });
    } catch (err) {
      console.error("LOAD ROLES ERROR:", err);
      setRoles([]);
      setError("Failed to load roles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles(page);
  }, [page]);

  /* ================= ACTION HANDLERS ================= */

  const handleEdit = (role) => {
    setEditRole(role);
    setShowModal(true);
  };

  const handleDelete = (role) => {
    setConfirmData({
      title: "Delete Role",
      message: `Are you sure you want to delete the role "${role.name}"? This action cannot be undone.`,
      onConfirm: async () => {
        try {
          setConfirmLoading(true);
          await deleteRole(role.id);
          toast.success("Role deleted");
          setConfirmData(null);
          loadRoles(page);
        } finally {
          setConfirmLoading(false);
        }
      }
    });
  };

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3>Role Management</h3>
        <button
          className="primary add-btn"
          onClick={() => {
            setEditRole(null);
            setShowModal(true);
          }}
        >
          <FiPlus className="btn-icon" />
          Add Role
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Created On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="empty">
                  Loading roles...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="4" className="empty error">
                  {error}
                </td>
              </tr>
            ) : roles.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty">
                  No roles found
                </td>
              </tr>
            ) : (
              roles.map((role) => (
                <tr key={role.id}>
                  <td>{role.name}</td>
                  <td>{role.description || "-"}</td>
                  <td>
                    {role.createdAt
                      ? new Date(role.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="actions">
                    <button onClick={() => handleEdit(role)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => handleDelete(role)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            disabled={page === pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {showModal && (
        <CreateRoleModal
          role={editRole}
          onClose={() => setShowModal(false)}
          onSuccess={() => loadRoles(page)}
        />
      )}
      {confirmData && (
        <ConfirmModal
          title={confirmData.title}
          message={confirmData.message}
          loading={confirmLoading}
          onConfirm={confirmData.onConfirm}
          onCancel={() => setConfirmData(null)}
        />
      )}
    </div>
  );
};

export default Roles;
