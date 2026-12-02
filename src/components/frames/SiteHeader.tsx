import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

function Logo() {
  return (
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
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <div className="header-in">
          <Logo />
          <nav className="nav-desk" aria-label="Principal">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? "is-on" : "")}
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <MagneticButton className="cta header-cta" to="/equipo#reserva">
            Reservar una primera conversación
          </MagneticButton>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen(true)}
          >
            Menú
          </button>
        </div>
      </header>
      <div className={`drawer${open ? " is-open" : ""}`} id="drawer" hidden={!open}>
        <div className="drawer-in">
          <Logo />
          <button className="drawer-close" type="button" onClick={() => setOpen(false)}>
            Cerrar
          </button>
        </div>
        <nav aria-label="Móvil">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "is-on" : "")}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/equipo#reserva">Reservar una primera conversación</Link>
        </nav>
        <p>juan.londono@talentum.es · +34 620 294 447</p>
        <p>Estudio Talentum · Las Vistillas, Madrid</p>
      </div>
    </>
  );
}
