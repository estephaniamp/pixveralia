import { Layers, Clock, RefreshCw, CircleCheck } from "lucide-react";

import "./MetricCard.css";

const metricTypes = {
  total: {
    icon: Layers,
    theme: "purple",
  },
  review: {
    icon: Clock,
    theme: "amber",
  },
  changes: {
    icon: RefreshCw,
    theme: "pink",
  },
  approved: {
    icon: CircleCheck,
    theme: "green",
  },
};

export default function MetricCard({ label, value, type = "total" }) {
  const metric = metricTypes[type] || metricTypes.total;
  const Icon = metric.icon;

  return (
    <article className="metric-card">
      <div className={`metric-card__icon metric-card__icon--${metric.theme}`}>
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      </div>

      <div className="metric-card__content">
        <span className="metric-card__value">{value}</span>

        <p className="metric-card__label">{label}</p>
      </div>
    </article>
  );
}
