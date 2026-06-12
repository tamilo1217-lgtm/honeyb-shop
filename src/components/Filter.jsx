import { hairTypes } from "../data/products";
import "./Filter.css";

export default function Filter({ activeFilter, onFilterChange, searchQuery, onSearchChange, resultCount }) {
  return (
    <div className="filter-section">
      <div className="search-wrap">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Buscar por nombre o aroma..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button className="search-clear" onClick={() => onSearchChange("")}>✕</button>
        )}
      </div>

      <div className="filter-pills">
        <span className="filter-label">Tipo de cabello:</span>
        <div className="pills">
          {hairTypes.map(type => (
            <button
              key={type}
              className={`pill ${activeFilter === type ? "pill--active" : ""}`}
              onClick={() => onFilterChange(type)}
            >
              {type === "todos" ? "Todos" : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count">
        {resultCount === 0
          ? "Sin resultados para ese filtro"
          : `${resultCount} producto${resultCount !== 1 ? "s" : ""} encontrado${resultCount !== 1 ? "s" : ""}`}
      </p>
    </div>
  );
}