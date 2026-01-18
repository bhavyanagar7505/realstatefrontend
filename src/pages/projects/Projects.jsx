import { useEffect, useState } from "react";
import {
  getProjectsPaginated,
  deleteProject
} from "../../services/admin.services";
import CreateProjectModal from "../../components/admin/CreateProjectModal";
import ConfirmModal from "../../components/common/ConfirmModal";
import { FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

import "../../style/dashboard.css";
import "../../style/modal.css";


const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [editProject, setEditProject] = useState(null);

  const [confirmData, setConfirmData] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  /* ================= LOAD PROJECTS ================= */
  const loadProjects = async (currentPage) => {
    try {
      setLoading(true);
      setError(null);

      const res = await getProjectsPaginated(currentPage, 10);

      const list =
        Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.data?.data)
            ? res.data.data
            : [];

      const pagination =
        res?.pagination ||
        res?.data?.pagination || { page: 1, totalPages: 1 };

      setProjects(list);
      setPagination(pagination);

    } catch (err) {
      console.error("LOAD PROJECTS ERROR:", err);
      setProjects([]);
      setError("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects(page);
  }, [page]);

  /* ================= ACTIONS ================= */

  const handleAdd = () => {
    setEditProject(null);
    setShowModal(true);
  };

  const handleEdit = (project) => {
    setEditProject(project);
    setShowModal(true);
  };

  const handleDelete = (project) => {
    setConfirmData({
      title: "Delete Project",
      message: `Are you sure you want to delete ${project.name}?`,
      onConfirm: async () => {
        try {
          setConfirmLoading(true);
          await deleteProject(project.id);
          toast.success("Project deleted");
          setConfirmData(null);
          loadProjects(page);
        } finally {
          setConfirmLoading(false);
        }
      }
    });
  };

  /* ================= RENDER ================= */

  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3>Projects</h3>

        <button className="primary add-btn" onClick={handleAdd}>
          <FiPlus className="btn-icon" />
          Add Project
        </button>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Status</th>
              <th>Created On</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="empty">
                  Loading projects...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="5" className="empty error">
                  {error}
                </td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  No projects found
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id}>
                  <td>{project.name}</td>
                  <td>{project.location}</td>
                  <td>{project.status}</td>
                  <td>
                    {project.createdAt
                      ? new Date(project.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="actions">
                    <button onClick={() => handleEdit(project)}>
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => handleDelete(project)}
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

      {/* ✅ MODAL OPENS ONLY WHEN showModal === true */}
      {showModal && (
        <CreateProjectModal
          project={editProject}
          onClose={() => setShowModal(false)}
          onSuccess={() => loadProjects(page)}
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

export default Projects;
