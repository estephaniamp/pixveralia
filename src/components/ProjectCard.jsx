import { Link } from "react-router-dom";
import { FolderOpen, ArrowUpRight } from "lucide-react";
import "./ProjectCard.css";

export default function ProjectCard({ project, materialCount = 0, index = 0 }) {
  return (
    <Link className="card project-card" to={`/proyectos/${project.id}`}>
      <div className={`project-card__cover project-card__cover--${index % 4}`}>
        <FolderOpen size={48} strokeWidth={1.3} aria-hidden="true" />
      </div>

      <div className="project-card__info">
        <h3 className="project-card__name">{project.name}</h3>

        <div className="project-card__details">
          <span>
            {materialCount} {materialCount === 1 ? "material" : "materiales"}
          </span>

          <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
