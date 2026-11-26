import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FolderPlus,
  FolderOpen,
  Plus,
  ArrowLeft,
  ArrowUpRight,
  FileImage,
  ClipboardList,
} from "lucide-react";

import { useWorkspace } from "../context/Workspace";
import { Heading, Badge } from "../components/UI";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

export default function Projects() {
  const { data, update, busy } = useWorkspace();
  const { id } = useParams();
  const { projects, reviews } = data;

  const project = projects.find((p) => p.id === id);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || busy) return;

    if (
      await update((d) => ({
        ...d,
        projects: [
          ...d.projects,
          {
            id: crypto.randomUUID(),
            name: name.trim(),
            description: description.trim(),
          },
        ],
      }))
    ) {
      setName("");
      setDescription("");
    }
  }

  /* Project detail */

  if (id) {
    if (!project) {
      return (
        <div className="projects-page">
          <div className="card projects-page__empty">
            <div className="projects-page__empty-icon">
              <FolderOpen size={36} strokeWidth={1.4} />
            </div>

            <h2>Proyecto no encontrado</h2>

            <p>No encontramos el proyecto que estás buscando.</p>

            <Link className="projects-page__back" to="/proyectos">
              <ArrowLeft size={16} />
              Volver a proyectos
            </Link>
          </div>
        </div>
      );
    }

    const projectReviews = reviews.filter((r) => r.projectId === id);

    return (
      <div className="projects-page">
        <Link className="projects-page__back" to="/proyectos">
          <ArrowLeft size={16} />
          Volver a proyectos
        </Link>

        <Heading
          title={project.name}
          description={
            project.description || "Gestiona los materiales de este proyecto."
          }
        />

        <section className="card projects-page__panel">
          <div className="projects-page__section-heading">
            <h2>Revisiones</h2>

            <span className="projects-page__count">
              {projectReviews.length}{" "}
              {projectReviews.length === 1 ? "material" : "materiales"}
            </span>
          </div>

          {projectReviews.length ? (
            <div className="projects-page__reviews">
              {projectReviews.map((r) => (
                <Link
                  className="projects-page__review"
                  key={r.id}
                  to={"/revisiones/" + r.id}
                >
                  <div className="projects-page__review-icon">
                    <FileImage size={21} strokeWidth={1.7} />
                  </div>

                  <span className="projects-page__review-name">{r.name}</span>

                  <Badge status={r.status} />

                  <ArrowUpRight
                    className="projects-page__review-arrow"
                    size={16}
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="projects-page__empty">
              <div className="projects-page__empty-icon">
                <ClipboardList size={36} strokeWidth={1.4} />
              </div>

              <h3>Aún no hay revisiones</h3>

              <p>
                Agrega tu primer material creativo para comenzar a revisar este
                proyecto.
              </p>
            </div>
          )}

          <div className="projects-page__actions">
            <Link
              className="projects-page__button"
              to={"/revisiones/nueva?project=" + id}
            >
              <Plus size={18} />
              Crear revisión
            </Link>
          </div>
        </section>
      </div>
    );
  }

  /* Projects list */

  return (
    <div className="projects-page">
      <Heading
        title="Proyectos"
        description="Organiza campañas y materiales."
      />

      {/* Create project */}

      <form className="card projects-page__form" onSubmit={handleSubmit}>
        <div className="projects-page__form-heading">
          <div className="projects-page__form-icon">
            <FolderPlus size={24} strokeWidth={1.7} />
          </div>

          <div>
            <h2>Nuevo proyecto</h2>

            <p>Un espacio para organizar tus materiales creativos.</p>
          </div>
        </div>

        <label className="projects-page__field">
          Nombre
          <input
            required
            placeholder="Ej. Campaña de verano"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="projects-page__field">
          <span>
            Descripción{" "}
            <span className="projects-page__optional">(Opcional)</span>
          </span>

          <textarea
            rows={4}
            placeholder="Describe brevemente el objetivo de tu proyecto..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="projects-page__actions">
          <button
            type="submit"
            className="projects-page__button"
            disabled={busy || !name.trim()}
          >
            <Plus size={18} />

            {busy ? "Guardando..." : "Crear proyecto"}
          </button>
        </div>
      </form>

      {/* Projects collection */}

      <section className="projects-page__collection">
        <div className="projects-page__section-heading">
          <h2>Mis proyectos</h2>

          <span className="projects-page__count">
            {projects.length} {projects.length === 1 ? "proyecto" : "proyectos"}
          </span>
        </div>

        {projects.length ? (
          <div className="projects-page__grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                materialCount={
                  reviews.filter((review) => review.projectId === project.id)
                    .length
                }
              />
            ))}
          </div>
        ) : (
          <div className="card projects-page__empty">
            <div className="projects-page__empty-icon">
              <FolderOpen size={36} strokeWidth={1.4} />
            </div>

            <h3>Todo comienza con una idea</h3>

            <p>
              Crea tu primer proyecto y comienza a organizar tus materiales
              creativos.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
