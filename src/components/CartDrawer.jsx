import { useCart } from "../context/CartContext";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, totalCount, totalPrice, updateQty, removeItem, clearCart } = useCart();

  return (
    <>
      <div
        className={`drawer-overlay ${isOpen ? "drawer-overlay--visible" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      <aside className={`drawer ${isOpen ? "drawer--open" : ""}`} aria-label="Carrito de compras">
        <div className="drawer-header">
          <div className="drawer-title-wrap">
            <h2 className="drawer-title">Tu carrito</h2>
            {totalCount > 0 && (
              <span className="drawer-count">{totalCount} {totalCount === 1 ? "producto" : "productos"}</span>
            )}
          </div>
          <button className="drawer-close" onClick={() => setIsOpen(false)} aria-label="Cerrar carrito">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <span className="drawer-empty-icon">🧴</span>
              <p>Tu carrito está vacío</p>
              <button className="btn-keep-shopping" onClick={() => setIsOpen(false)}>
                Ver productos
              </button>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map(item => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-info" style={{ "--item-bg": item.bg }}>
                    <span className="cart-item-emoji">{item.emoji}</span>
                  </div>
                  <div className="cart-item-details">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-scent">{item.scent}</p>
                    <p className="cart-item-line-total">
                      {(item.price * item.qty).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="subtotal-row">
              <span>Subtotal</span>
              <span className="subtotal-value">
                {totalPrice.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}
              </span>
            </div>
            <p className="shipping-note">🚚 Envío gratis en pedidos superiores a $80.000</p>
           <button className="btn-checkout" onClick={() => {
              const descripcion = items.map(i => `${i.name} x${i.qty}`).join(", ");
              const totalCOP = totalPrice.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
              window.open(`https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=honeybnaturalcosmetics%40gmail.com&item_name=${encodeURIComponent("HoneyB - " + descripcion)}&currency_code=COP&amount=${totalPrice}`, "_blank");
            }}>
              Pagar {totalPrice.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
            <button className="btn-clear" onClick={clearCart}>Vaciar carrito</button>
          </div>
        )}
      </aside>
    </>
  );
}