import { useEffect, useState } from "react";
import { assignPartnerToProject } from "../../services/partner.services";
import { getProjects } from "../../services/admin.services";
import { toast } from "react-toastify";

import "../../style/modal.css";

const AssignPartnerModal = ({ partner, onClose, onSuccess }) => {
    const [projects, setProjects] = useState([]);
    const [projectId, setProjectId] = useState("");
    const [investmentAmount, setInvestmentAmount] = useState("");
    const [loading, setLoading] = useState(false);

    // ✅ NEW: editable partner name
    const [partnerName, setPartnerName] = useState(partner?.name || "");

    /* ================= LOAD PROJECTS ================= */
    useEffect(() => {
        const loadProjects = async () => {
            try {
                const res = await getProjects();
                const list = Array.isArray(res)
                    ? res
                    : Array.isArray(res?.data)
                        ? res.data
                        : [];
                setProjects(list);
            } catch {
                toast.error("Failed to load projects");
            }
        };

        loadProjects();
    }, []);

    /* ================= ASSIGN ================= */
    const handleAssign = async () => {
        const projectIdNum = Number(projectId);
        const investmentNum = Number(investmentAmount);

        if (!projectIdNum || !investmentNum || investmentNum <= 0) {
            toast.error("Valid project & investment amount required");
            return;
        }

        try {
            setLoading(true);

            await assignPartnerToProject(partner.id, {
                projectId: projectIdNum,
                investmentAmount: investmentNum
            });

            toast.success("Partner assigned successfully");
            onSuccess();
            onClose();
        } catch (err) {
            toast.error(err.message || "Failed to assign partner");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Assign Partner to Project</h3>

                <div className="form-group">
                    <label>Partner</label>
                    <input
                        value={partnerName}
                        onChange={e => setPartnerName(e.target.value)}
                        placeholder="Enter partner name"
                    />
                </div>

                {/* Project */}
                <div className="form-group">
                    <label>Project *</label>
                    <select value={projectId} onChange={e => setProjectId(e.target.value)}>
                        <option value="">Select project</option>
                        {projects.map(p => (
                            <option key={p.id} value={p.id}>
                                {p.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Investment */}
                <div className="form-group">
                    <label>Investment Amount (₹) *</label>
                    <input
                        type="number"
                        value={investmentAmount}
                        onChange={e => setInvestmentAmount(e.target.value)}
                        placeholder="Enter investment amount"
                    />
                </div>

                {/* Actions */}
                <div className="modal-actions">
                    <button className="secondary" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className="primary"
                        disabled={loading}
                        onClick={handleAssign}
                    >
                        Assign Partner
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AssignPartnerModal;
