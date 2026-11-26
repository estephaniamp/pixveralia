import { NavLink } from "react-router-dom";
import {
  House,
  ClipboardCheck,
  Folder,
  Image,
  ChartNoAxesColumn,
  Layers,
} from "lucide-react";
import logo from "../assets/brand/Pixveralia-logo.svg";
const links = [
  ["/", "Inicio", House],
  ["/revisiones", "Revisiones", ClipboardCheck],
  ["/proyectos", "Proyectos", Folder],
  ["/materiales", "Materiales", Image],
  ["/reportes", "Reportes", ChartNoAxesColumn],
  ["/plantillas", "Plantillas", Layers],
];
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img src={logo} alt="Pixveralia" className="sidebar__logo" />
        <p className="sidebar__tagline">Every detail matters.</p>
      </div>
      <nav aria-label="Navegación principal">
        {links.map(([to, label, Icon]) => (
          <NavLink
            end={to === "/"}
            key={to}
            to={to}
            className={({ isActive }) =>
              "sidebar__link" + (isActive ? " sidebar__link--active" : "")
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
