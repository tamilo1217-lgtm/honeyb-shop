import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const { totalCount, setIsOpen } = useCart();

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">🍯</span>
          <div className="logo-text">
            <span className="logo-brand">HoneyB</span>
            <span className="logo-sub">Shampoo Sólido</span>
          </div>
        </div>

        <nav className="nav">
          <a href="#productos">Productos</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#nosotros">Nosotros</a>
        </nav>

        <button
          className="cart-btn"
          onClick={() => setIsOpen(true)}
          aria-label={`Carrito con ${totalCount} productos`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {totalCount > 0 && (
            <span className="cart-badge" key={totalCount}>{totalCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}