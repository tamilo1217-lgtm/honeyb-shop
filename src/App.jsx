import { useState, useMemo } from "react";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Filter from "./components/Filter";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import { products } from "./data/products";
import "./App.css";

function Shop() {
  const [activeFilter, setActiveFilter] = useState("todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesHair = activeFilter === "todos" || p.hairType.includes(activeFilter);
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.scent.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q);
      return matchesHair && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <>
      <Header />
      <CartDrawer />
      <main>

        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <p className="hero-eyebrow">Cosmética natural · Cero plástico</p>
            <h1 className="hero-title">Tu cabello,<br /><span className="hero-accent">sin compromiso</span></h1>
            <p className="hero-desc">Shampoos sólidos 100% naturales. Sin sulfatos, sin parabenos, sin plástico. Una barra reemplaza hasta 3 botellas.</p>
            <div className="hero-badges">
              <span>🌱 Vegano</span>
              <span>♻️ Sin plástico</span>
              <span>🐝 Miel colombiana</span>
              <span>💧 Hasta 80 lavadas</span>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/aroma-flor-cafe.jpg" alt="HoneyB Shampoo Sólido" className="hero-img" />
          </div>
        </section>

        {/* PRODUCTOS */}
        <section id="productos" className="products-section">
          <div className="section-header">
            <h2 className="section-title">Nuestros productos</h2>
            <p className="section-sub">Encuentra el shampoo ideal para tu tipo de cabello</p>
          </div>
          <Filter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            resultCount={filtered.length}
          />
          {filtered.length === 0 ? (
            <div className="no-results">
              <p>No encontramos productos con esos filtros.</p>
              <button onClick={() => { setActiveFilter("todos"); setSearchQuery(""); }}>Limpiar filtros</button>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(p => (<ProductCard key={p.id} product={p} />))}
            </div>
          )}
        </section>

        {/* HISTORIA */}
        <section id="nosotros" className="story-section">
          <div className="story-image-wrap">
            <img src="/images/apicultor.jpg" alt="Apicultor proveedor de HoneyB" className="story-img" />
          </div>
          <div className="story-content">
            <p className="story-eyebrow">Nuestra historia</p>
            <h2 className="story-title">De las colmenas colombianas a tu cabello</h2>
            <p className="story-text">
              HoneyB nació con una idea simple: crear productos que cuiden el cabello 
              sin dañar el planeta. Nuestra miel viene directamente de apicultores 
              colombianos que trabajan en armonía con los ecosistemas locales.
            </p>
            <p className="story-text">
              Cada barra de shampoo es elaborada artesanalmente con ingredientes 
              naturales, sin químicos agresivos y sin envases plásticos. 
              Porque creemos que la belleza verdadera no le cuesta nada a la tierra.
            </p>
            <div className="story-stats">
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Natural</span>
              </div>
              <div className="stat">
                <span className="stat-number">0</span>
                <span className="stat-label">Plástico</span>
              </div>
              <div className="stat">
                <span className="stat-number">80+</span>
                <span className="stat-label">Lavadas por barra</span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section id="beneficios" className="benefits-section">
          <h2 className="section-title">¿Por qué sólido?</h2>
          <div className="benefits-grid">
            {[
              { icon: "🌍", title: "Hasta 80 lavadas", desc: "Una barra equivale a 2–3 botellas de shampoo líquido convencional." },
              { icon: "🧴", title: "Sin envase de plástico", desc: "Empaque 100% cartón reciclado. Tu compra no genera basura plástica." },
              { icon: "✈️", title: "Ideal para viaje", desc: "Pasa sin problema por el control de líquidos en aeropuertos." },
              { icon: "🔬", title: "Fórmula limpia", desc: "Sin SLS, sin parabenos, sin siliconas. Solo lo que tu cabello necesita." }
            ].map(b => (
              <div key={b.title} className="benefit-card">
                <span className="benefit-icon">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

       {/* GALERÍA */}
        <section className="gallery-section">
          <h2 className="section-title">HoneyB en el mundo</h2>
          <p className="section-sub">Nuestros productos viajan contigo</p>
          <div className="gallery-grid">
            <img src="/images/sombrillas.jpg" alt="HoneyB en Guatapé" className="gallery-img gallery-img--tall" />
            <div className="gallery-col">
              <img src="/images/roca.jpg" alt="HoneyB en la roca" className="gallery-img" />
              <img src="/images/jabon1.jpg" alt="Jabón HoneyB" className="gallery-img" />
            </div>
            <img src="/images/producto-lago.jpg" alt="HoneyB junto a un lago" className="gallery-img gallery-img--tall" />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-logo">🍯 HoneyB</span>
              <p>Shampoo sólido colombiano. Hecho con miel de abeja y amor por el planeta.</p>
            </div>
            <div className="footer-links">
              <a href="#productos">Productos</a>
              <a href="#beneficios">Beneficios</a>
              <a href="#nosotros">Nuestra historia</a>
              <a href="https://www.instagram.com/honeyb_natural_cosmetics/" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <p className="footer-copy">© 2025 HoneyB Natural Cosmetics. Todos los derechos reservados.</p>
        </footer>

      </main>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  );
}