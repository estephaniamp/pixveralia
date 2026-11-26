import { useState } from "react";
import { Search, X } from "lucide-react";
import "./GlobalSearch.css";

export default function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className="global-search"
      role="search"
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsFocused(false);
        }
      }}
    >
      <Search size={18} strokeWidth={1.7} />

      <input
        type="search"
        className="global-search__input"
        placeholder="Buscar material, proyecto o revisión..."
        aria-label="Buscar en Pixveralia"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsFocused(true);
        }}
        onClick={() => setIsFocused(true)}
      />

      {query && (
        <button
          type="button"
          className="global-search__clear"
          aria-label="Limpiar búsqueda"
          onClick={() => setQuery("")}
        >
          <X size={16} />
        </button>
      )}

      {isFocused && query.trim() && (
        <div className="global-search__dropdown" role="status">
          <div className="global-search__empty-icon">
            <Search size={24} strokeWidth={1.5} />
          </div>

          <h3 className="global-search__title">¡Próximamente!</h3>

          <p className="global-search__description">
            Estamos trabajando en la búsqueda global para que encuentres tus
            materiales, proyectos y revisiones en segundos.
          </p>

          <span className="global-search__message">
            Cada detalle importa. 💜
          </span>
        </div>
      )}
    </div>
  );
}
