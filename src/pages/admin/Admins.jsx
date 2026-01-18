import { useEffect, useState } from "react";
import ConfirmModal from "../../components/common/ConfirmModal";
import {
    getAdminsPaginated,
    deleteAdmin,
    updateAdminStatus
} from "../../services/superAdmin.services";
import CreateAdminModal from "../../components/admin/CreateAdminModal";
import "../../style/dashboard.css";
import "../../style/modal.css";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";
import AdminPermissionModal from "../../components/admin/AdminPermissionModal";

const Admins = () => {
    const [admins, setAdmins] = useState([]);
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1
    });
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [editAdmin, setEditAdmin] = useState(null);

    const [confirmData, setConfirmData] = useState(null);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [permissionAdmin, setPermissionAdmin] = useState(null);


    const loadAdmins = async (currentPage) => {
        try {
            setLoading(true);
            setError(null);

            const res = await getAdminsPaginated(currentPage, 10);
            setAdmins(Array.isArray(res?.data) ? res.data : []);
            setPagination(res?.pagination || { page: 1, totalPages: 1 });
        } catch (err) {
            console.error("LOAD ADMINS ERROR:", err);
            setAdmins([]);
            setError("Failed to load admins");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAdmins(page);
    }, [page]);

    /* ================= ACTION HANDLERS ================= */

    const handleDelete = (admin) => {
        setConfirmData({
            title: "Delete Admin",
            message: `Are you sure you want to delete ${admin.name}? This action cannot be undone.`,
            onConfirm: async () => {
                try {
                    setConfirmLoading(true);
                    await deleteAdmin(admin.id);
                    toast.success("Admin deleted");
                    setConfirmData(null);
                    loadAdmins(page);
                } finally {
                    setConfirmLoading(false);
                }
            }
        });
    };

    const handleStatusToggle = (admin) => {
        const newStatus = admin.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

        setConfirmData({
            title: `${newStatus === "INACTIVE" ? "Deactivate" : "Activate"} Admin`,
            message: `Are you sure you want to ${newStatus.toLowerCase()} ${admin.name}?`,
            onConfirm: async () => {
                try {
                    setConfirmLoading(true);
                    await updateAdminStatus(admin.id, newStatus);
                    toast.success("Admin status updated");
                    setConfirmData(null);
                    loadAdmins(page);
                } finally {
                    setConfirmLoading(false);
                }
            }
        });
    };

    const handleEdit = (admin) => {
        setEditAdmin(admin);
        setShowModal(true);
    };

    return (
        <div className="dashboard-section">
            <div className="section-header">
                <h3>Admin Management</h3>
                <button
                    className="primary add-btn"
                    onClick={() => {
                        setEditAdmin(null);
                        setShowModal(true);
                    }}
                >
                    <FiPlus className="btn-icon" />
                    Add Admin
                </button>
            </div>

            <div className="table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Created On</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="7" className="empty">
                                    Loading admins...
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan="7" className="empty error">
                                    {error}
                                </td>
                            </tr>
                        ) : admins.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="empty">
                                    No admins found
                                </td>
                            </tr>
                        ) : (
                            admins.map((admin) => (
                                <tr key={admin.id}>
                                    <td>{admin.name}</td>
                                    <td>{admin.email}</td>
                                    <td>{admin.phone || "-"}</td>
                                    <td>
                                        {admin.city || "-"}, {admin.state || "-"},{" "}
                                        {admin.country || "-"}
                                    </td>
                                    <td>{admin.status}</td>
                                    <td>
                                        {admin.createdAt
                                            ? new Date(admin.createdAt).toLocaleDateString()
                                            : "-"}
                                    </td>
                                    <td className="actions">
                                        <button onClick={() => handleEdit(admin)}>Edit</button>

                                        <button onClick={() => handleStatusToggle(admin)}>
                                            {admin.status === "ACTIVE"
                                                ? "Deactivate"
                                                : "Activate"}
                                        </button>

                                        <button
                                            onClick={() => setPermissionAdmin(admin)}
                                        >
                                            Permissions
                                        </button>

                                        <button
                                            className="danger"
                                            onClick={() => handleDelete(admin)}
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
                <CreateAdminModal
                    admin={editAdmin}
                    onClose={() => setShowModal(false)}
                    onSuccess={() => loadAdmins(page)}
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

            {permissionAdmin && (
                <AdminPermissionModal
                    admin={permissionAdmin}
                    onClose={() => setPermissionAdmin(null)}
                />
            )}

        </div>
    );
};

export default Admins;
