import { Link } from "react-router-dom";
import {
  Layers,
  Clock,
  RefreshCw,
  CircleCheck,
  ClipboardList,
  FolderOpen,
  FileImage,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { useWorkspace } from "../context/Workspace";
import { Heading, Badge, NewReview } from "../components/UI";
import { statuses } from "../utils/review";
import "./Dashboard.css";
import ProjectCard from "../components/ProjectCard";

const statusColors = ["#CBD5E1", "#E8B452", "#E6819C", "#76B98A"];

export default function Dashboard() {
  const { data } = useWorkspace();
  const { reviews, projects } = data;

  const total = reviews.length;

  const counts = statuses.map(
    (status) => reviews.filter((review) => review.status === status).length,
  );

  const metrics = [
    {
      label: "Materiales totales",
      value: total,
      icon: Layers,
      theme: "purple",
    },
    {
      label: "En revisión",
      value: counts[1],
      icon: Clock,
      theme: "amber",
    },
    {
      label: "Con cambios",
      value: counts[2],
      icon: RefreshCw,
      theme: "pink",
    },
    {
      label: "Aprobados",
      value: counts[3],
      icon: CircleCheck,
      theme: "green",
    },
  ];

  // Build the donut chart from the current review counts.
  const chartTotal = counts.reduce((sum, count) => sum + count, 0);
  let accumulated = 0;

  const chartSegments = counts.map((count, index) => {
    const start = accumulated;
    const percentage = chartTotal ? (count / chartTotal) * 100 : 0;

    accumulated += percentage;

    return `${statusColors[index]} ${start}% ${accumulated}%`;
  });

  const chartBackground = chartTotal
    ? `conic-gradient(${chartSegments.join(", ")})`
    : "#EDF0F5";

  return (
    <div className="dashboard">
      <Heading
        title="Inicio"
        description="Gestiona la calidad de tus materiales creativos."
      >
        <NewReview />
      </Heading>

      {/* Metrics */}

      <div className="dashboard__metrics">
        {metrics.map(({ label, value, icon: Icon, theme }) => (
          <article className="card dashboard__metric" key={label}>
            <div
              className={`dashboard__metric-icon dashboard__metric-icon--${theme}`}
            >
              <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <div className="dashboard__metric-content">
              <strong className="dashboard__metric-value">{value}</strong>

              <p className="dashboard__metric-label">{label}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard__overview">
        {/* Recent reviews */}

        <section className="card dashboard__panel">
          <div className="dashboard__section-heading">
            <h2>Revisiones recientes</h2>

            <Link className="dashboard__link" to="/revisiones">
              Ver todas
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {reviews.length ? (
            <div className="dashboard__reviews">
              {reviews
                .slice(-5)
                .reverse()
                .map((review) => (
                  <Link
                    className="dashboard__review"
                    key={review.id}
                    to={"/revisiones/" + review.id}
                  >
                    <div className="dashboard__review-icon">
                      <FileImage
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="dashboard__review-info">
                      <span className="dashboard__review-name">
                        {review.name}
                      </span>

                      <span className="dashboard__review-caption">
                        Material creativo
                      </span>
                    </div>

                    <Badge status={review.status} />

                    <ArrowUpRight
                      className="dashboard__review-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
            </div>
          ) : (
            <div className="dashboard__empty">
              <div className="dashboard__empty-icon">
                <ClipboardList size={36} strokeWidth={1.4} aria-hidden="true" />
              </div>

              <h3>Aún no hay revisiones</h3>

              <p>
                Cada gran diseño comienza con una buena revisión. Crea la
                primera para comenzar.
              </p>

              <NewReview />
            </div>
          )}
        </section>

        {/* Materials status */}

        <section className="card dashboard__panel">
          <div className="dashboard__section-heading">
            <h2>Estado de materiales</h2>
          </div>

          <div className="dashboard__chart-container">
            <div
              className="dashboard__donut"
              style={{ background: chartBackground }}
              aria-hidden="true"
            >
              <div className="dashboard__donut-center">
                <strong>{total}</strong>
                <span>Materiales</span>
              </div>
            </div>
          </div>

          <div className="dashboard__legend">
            {statuses.map((status, index) => (
              <div className="dashboard__legend-item" key={status}>
                <span
                  className="dashboard__legend-dot"
                  style={{
                    backgroundColor: statusColors[index],
                  }}
                  aria-hidden="true"
                />

                <span className="dashboard__legend-label">{status}</span>

                <strong>{counts[index]}</strong>

                <span className="dashboard__legend-percentage">
                  {total ? Math.round((counts[index] / total) * 100) : 0}%
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Active projects */}

      <section className="dashboard__projects-section">
        <div className="dashboard__section-heading">
          <h2>Proyectos activos</h2>

          <Link className="dashboard__link" to="/proyectos">
            Ver todos
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {projects.length ? (
          <div className="dashboard__projects">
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
          <div className="card dashboard__empty">
            <div className="dashboard__empty-icon">
              <FolderOpen size={36} strokeWidth={1.4} aria-hidden="true" />
            </div>

            <h3>Organiza tus ideas</h3>

            <p>
              Crea tu primer proyecto y mantén todos tus materiales creativos en
              un mismo lugar.
            </p>

            <Link className="dashboard__empty-action" to="/proyectos">
              Crear un proyecto
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
