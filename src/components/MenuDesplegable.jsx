import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const CONSOLAS = [
  { id: "xbox", nombre: "Xbox Series X|S", icono: "🎮", ruta: "/catalogo-juegos?consola=xbox" },
  { id: "ps5", nombre: "PlayStation 5", icono: "🎮", ruta: "/ps5" },
  { id: "ps4", nombre: "PlayStation 4", icono: "🎮", ruta: "/catalogo-juegos?consola=ps4" },
  { id: "switch", nombre: "Nintendo Switch", icono: "🎮", ruta: "/catalogo-juegos?consola=switch" },
  { id: "pc", nombre: "PC", icono: "💻", ruta: "/catalogo-juegos?consola=pc" },
  { id: "accesorios", nombre: "Accesorios", icono: "🛍️", ruta: "/accesorios" },
];

export default function MenuDesplegable({ onClose, onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [serviciosAbierto, setServiciosAbierto] = useState(false);

  const go = (ruta) => {
    onClose?.();
    navigate(ruta, { state: { from: location.pathname } });
  };

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menú principal">
      <div className="menu-panel">
        {/* CABECERA CON LOGO Y CERRAR */}
        <div className="menu-cabecera">
          <img src="/logo.png" alt="Gameplay Habana" className="menu-logo" />
          <button
            type="button"
            className="menu-cerrar"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        </div>

        {/* BOTÓN INICIO */}
        <button type="button" className="menu-btn menu-btn-verde" onClick={() => go("/")}>
          <span className="menu-btn-icono" aria-hidden="true">🏠</span>
          <span className="menu-btn-texto">Gameplay Habana</span>
        </button>

        {/* SERVICIOS (DESPLEGABLE) */}
        <div className="menu-servicios">
          <button
            type="button"
            className="menu-btn menu-btn-cian"
            onClick={() => setServiciosAbierto((v) => !v)}
            aria-expanded={serviciosAbierto}
          >
            <span className="menu-btn-icono" aria-hidden="true">⚙️</span>
            <span className="menu-btn-texto">Servicios</span>
            <span className={`menu-flecha${serviciosAbierto ? " abierta" : ""}`}>⌄</span>
          </button>

          {serviciosAbierto && (
            <div className="menu-servicios-lista">
              {CONSOLAS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="menu-consola"
                  onClick={() => go(c.ruta)}
                >
                  <span className="menu-consola-icono" aria-hidden="true">{c.icono}</span>
                  <span className="menu-consola-nombre">{c.nombre}</span>
                  <span className="menu-consola-flecha" aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TIENDA */}
        <button type="button" className="menu-btn menu-btn-verde" onClick={() => go("/ps5")}>
          <span className="menu-btn-icono" aria-hidden="true">🛒</span>
          <span className="menu-btn-texto">Tienda</span>
        </button>

        {/* INICIAR SESIÓN */}
        <button
          type="button"
          className="menu-btn menu-btn-verde"
          onClick={() => {
            onClose?.();
            onLogin?.();
          }}
        >
          <span className="menu-btn-icono" aria-hidden="true">👤</span>
          <span className="menu-btn-texto">Iniciar sesión</span>
        </button>
      </div>
    </div>
  );
}