import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProjectById } from "../../services/admin.services";
import {
  FaBuilding
} from "react-icons/fa";
import {
  FiInfo,
  FiList,
  FiShield,
  FiCheckCircle,
  FiXCircle
} from "react-icons/fi";
import "../../style/project-detail.css";

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    getProjectById(id).then(setProject);
  }, [id]);

  if (!project) return <div className="loader">Loading...</div>;

  const general = project.fields.filter(f => f.field.category === "GENERAL");
  const compliance = project.fields.filter(f => f.field.category === "COMPLIANCE");

  return (
    <div className="project-detail">
      <h2>
        <FaBuilding /> {project.name}
      </h2>

      <section>
        <h4><FiInfo /> Basic Info</h4>
        <p><b>Location:</b> {project.location}</p>
        <p><b>Status:</b> {project.status}</p>
      </section>

      <section>
        <h4><FiList /> Additional Details</h4>
        {general.length === 0 && <p>-</p>}
        {general.map(f => (
          <p key={f.id}>
            <b>{f.field.name}:</b> {f.value}
          </p>
        ))}
      </section>

      <section>
        <h4><FiShield /> Compliance</h4>
        {compliance.map(f => (
          <p key={f.id}>
            {f.value === "true"
              ? <FiCheckCircle color="green" />
              : <FiXCircle color="red" />
            }
            <b style={{ marginLeft: 6 }}>{f.field.name}</b>
          </p>
        ))}
      </section>
    </div>
  );
};

export default ProjectDetail;
