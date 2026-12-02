import { Link } from "react-router-dom";
import { contact, nav } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <Link to="/" className="logo" aria-label="Talentum, inicio">
            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
              <polygon
                points="14,2.6 25.4,14 14,25.4 2.6,14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            <span className="logo-type">
              <span>Talen</span>
              <span>tum</span>
            </span>
          </Link>
          <p>
            {contact.address}
            <br />
            {contact.place}
            <br />
            {contact.street}
          </p>
        </div>
        <div>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            {contact.phone}
          </p>
          <nav className="legal" aria-label="Pie">
            {nav.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p>Coaching sistémico de equipos y liderazgo para organizaciones que se enfrentan a la incertidumbre.</p>
      </div>
      <p className="proto">
        Propuesta de diseño. No es el sitio oficial de Talentum. Textos e imágenes tomados de talentum.es.
      </p>
    </footer>
  );
}
