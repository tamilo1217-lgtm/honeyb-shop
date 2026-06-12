import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = items.find(i => i.id === product.id);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="card">
      <div className="card-image-wrap">
        <img src={product.image} alt={product.name} className="card-image" />
        <span className="card-grams">{product.grams}</span>
      </div>

      <div className="card-body">
        <p className="card-subtitle">{product.subtitle}</p>
        <h3 className="card-name">{product.name}</h3>
        <p className="card-scent">✦ {product.scent}</p>
        <p className="card-desc">{product.description}</p>

        <div className="card-tags">
          {product.hairType.map(t => (
            <span key={t} className="card-tag">{t}</span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <span className="card-price">
          {product.price.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}
        </span>
        <button
          className={`add-btn ${added ? "add-btn--added" : ""}`}
          onClick={handleAdd}
        >
          {added ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Agregado
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {inCart ? "Agregar otro" : "Al carrito"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}