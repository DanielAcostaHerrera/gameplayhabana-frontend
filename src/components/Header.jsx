import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { useCart } from "../context/CartContext";
import LoginModal from "./LoginModal";

import {
  FaHome,
  FaCog,
  FaShoppingCart,
  FaUser,
  FaLock,
  FaBars,
  FaChevronDown,
  FaChevronRight,
  FaPlaystation,
  FaXbox,
  FaDesktop,
  FaGamepad,
} from "react-icons/fa";

// ==========================================
// CONSOLAS
// ==========================================

const CONSOLAS = [
  {
    id: "xbox",
    nombre: "Xbox Series X|S",
    icono: FaXbox,
    ruta: "/catalogo-juegos?consola=xbox",
  },
  {
    id: "ps5",
    nombre: "PlayStation 5",
    icono: FaPlaystation,
    ruta: "/ps5",
  },
  {
    id: "ps4",
    nombre: "PlayStation 4",
    icono: FaPlaystation,
    ruta: "/catalogo-juegos?consola=ps4",
  },
  {
    id: "switch",
    nombre: "Nintendo Switch",
    icono: FaGamepad,
    ruta: "/catalogo-juegos?consola=switch",
  },
  {
    id: "pc",
    nombre: "PC",
    icono: FaDesktop,
    ruta: "/catalogo-juegos?consola=pc",
  },
];

// ==========================================
// COMPONENTE ICONO CARRITO
// ==========================================

function IconoCarrito({ className = "" }) {
  const { cartItems } = useCart();

  const cantidad = cartItems.length;

  return (
    <span className={`header-carrito-icono ${className}`}>
      <FaShoppingCart />

      {cantidad > 0 && (
        <span
          className="header-carrito-contador"
          aria-hidden="true"
        >
          {cantidad > 99 ? "99+" : cantidad}
        </span>
      )}
    </span>
  );
}

// ==========================================
// HEADER
// ==========================================

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [serviciosAbierto, setServiciosAbierto] = useState(false);

  const auth = useAuth();

  const { cartItems } = useCart();

  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null);

  const cantidadCarrito = cartItems.length;

  // ==========================================
  // NAVEGACIÓN
  // ==========================================

  const go = (ruta) => {
    setMenuAbierto(false);
    setServiciosAbierto(false);

    navigate(ruta, {
      state: {
        from: location.pathname,
      },
    });
  };

  // ==========================================
  // CONTROL DEL MENÚ LATERAL
  // ==========================================

  useEffect(() => {
    if (!menuAbierto) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflowAnterior;
    };
  }, [menuAbierto]);

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <header className="site-header">

      <div className="header-container header-bar">

        {/* ======================================
            LOGO
        ====================================== */}

        <NavLink
          to="/"
          className="header-logo"
        >
          <img
            src="/logo.png"
            alt="Gameplay Habana"
          />

          <span className="header-logo-textos">

            <span className="header-logo-marca">
              Gameplay <span>Habana</span>
            </span>

            <span className="header-logo-tagline">
              La tendencia en Cuba
            </span>

          </span>
        </NavLink>

        {/* ======================================
            NAVEGACIÓN SUPERIOR
        ====================================== */}

        <nav className="header-nav">

          {/* INICIO */}

          <NavLink
            to="/"
            className="header-link"
          >
            <FaHome className="header-link-icono" />

            <span className="header-link-texto">
              Gameplay Habana
            </span>
          </NavLink>

          {/* SERVICIOS */}

          <div
            className="header-servicios"
            onMouseEnter={() => setServiciosAbierto(true)}
            onMouseLeave={() => setServiciosAbierto(false)}
          >

            <button
              type="button"
              className="header-link header-link-btn"
              onClick={() =>
                setServiciosAbierto((v) => !v)
              }
              aria-expanded={serviciosAbierto}
            >
              <FaCog className="header-link-icono" />

              <span className="header-link-texto">
                Servicios
              </span>

              <FaChevronDown
                className={`header-flecha${
                  serviciosAbierto ? " abierta" : ""
                }`}
              />
            </button>

            {serviciosAbierto && (

              <div className="header-dropdown">

                {CONSOLAS.map((c) => {
                  const Icono = c.icono;

                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="header-dropdown-item"
                      onClick={() => go(c.ruta)}
                    >
                      <Icono className="header-dropdown-icono" />

                      <span>{c.nombre}</span>
                    </button>
                  );
                })}

              </div>

            )}

          </div>

          {/* ======================================
              CARRITO SUPERIOR
          ====================================== */}

          <button
            type="button"
            className="header-link header-link-btn"
            onClick={() => go("/carrito")}
            aria-label={`Carrito, ${cantidadCarrito} juegos`}
          >

            <IconoCarrito className="header-link-icono" />

            <span className="header-link-texto">
              Carrito
            </span>

          </button>

          {/* ======================================
              AUTENTICACIÓN
          ====================================== */}

          <button
            type="button"
            className="header-link header-link-btn"
            onClick={() => {
              if (auth.isLogged) {
                auth.logout();
              } else {
                setShowLogin(true);
              }
            }}
          >

            {auth.isLogged ? (
              <FaLock className="header-link-icono" />
            ) : (
              <FaUser className="header-link-icono" />
            )}

            <span className="header-link-texto">
              {auth.isLogged
                ? "Cerrar sesión"
                : "Iniciar sesión"}
            </span>

          </button>

        </nav>

        {/* ======================================
            BOTÓN MENÚ MÓVIL
        ====================================== */}

        <button
          type="button"
          className="header-menu-trigger"
          onClick={() => setMenuAbierto(true)}
          aria-label="Abrir menú"
          aria-haspopup="true"
          aria-expanded={menuAbierto}
        >
          <FaBars />
        </button>

      </div>

      {/* ======================================
          MENÚ LATERAL
      ====================================== */}

      {menuAbierto && (

        <div
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          onMouseDown={(e) => {
            if (
              menuRef.current &&
              !menuRef.current.contains(e.target)
            ) {
              setMenuAbierto(false);
            }
          }}
        >

          <div
            className="menu-panel"
            ref={menuRef}
          >

            {/* CABECERA */}

            <div className="menu-cabecera">

              <img
                src="/logo.png"
                alt="Gameplay Habana"
                className="menu-logo"
              />

              <span className="menu-marca">
                Gameplay <span>Habana</span>
              </span>

              <span className="menu-tagline">
                La tendencia en Cuba
              </span>

            </div>

            {/* ======================================
                INICIO
            ====================================== */}

            <button
              type="button"
              className="menu-btn menu-btn-verde"
              onClick={() => go("/")}
            >

              <span
                className="menu-btn-icono"
                aria-hidden="true"
              >
                <FaHome />
              </span>

              <span className="menu-btn-texto">
                Gameplay Habana
              </span>

            </button>

            {/* ======================================
                SERVICIOS
            ====================================== */}

            <div className="menu-servicios">

              <button
                type="button"
                className="menu-btn menu-btn-cian"
                onClick={() =>
                  setServiciosAbierto((v) => !v)
                }
                aria-expanded={serviciosAbierto}
              >

                <span
                  className="menu-btn-icono"
                  aria-hidden="true"
                >
                  <FaCog />
                </span>

                <span className="menu-btn-texto">
                  Servicios
                </span>

                <FaChevronDown
                  className={`menu-flecha${
                    serviciosAbierto ? " abierta" : ""
                  }`}
                />

              </button>

              {serviciosAbierto && (

                <div className="menu-servicios-lista">

                  {CONSOLAS.map((consola) => {
                    const Icono = consola.icono;

                    return (
                      <button
                        key={consola.id}
                        type="button"
                        className="menu-consola"
                        onClick={() => go(consola.ruta)}
                      >

                        <span
                          className="menu-consola-icono"
                          aria-hidden="true"
                        >
                          <Icono />
                        </span>

                        <span className="menu-consola-nombre">
                          {consola.nombre}
                        </span>

                        <FaChevronRight
                          className="menu-consola-flecha"
                        />

                      </button>
                    );
                  })}

                </div>

              )}

            </div>

            {/* ======================================
                CARRITO LATERAL
            ====================================== */}

            <button
              type="button"
              className="menu-btn menu-btn-verde"
              onClick={() => go("/carrito")}
              aria-label={`Mi Carrito, ${cantidadCarrito} juegos`}
            >

              <span
                className="menu-btn-icono"
                aria-hidden="true"
              >
                <IconoCarrito />
              </span>

              <span className="menu-btn-texto">
                Mi Carrito
              </span>

            </button>

            {/* ======================================
                AUTENTICACIÓN
            ====================================== */}

            <button
              type="button"
              className="menu-btn menu-btn-verde"
              onClick={() => {
                setMenuAbierto(false);

                if (auth.isLogged) {
                  auth.logout();
                } else {
                  setShowLogin(true);
                }
              }}
            >

              <span
                className="menu-btn-icono"
                aria-hidden="true"
              >
                {auth.isLogged ? (
                  <FaLock />
                ) : (
                  <FaUser />
                )}
              </span>

              <span className="menu-btn-texto">
                {auth.isLogged
                  ? "Cerrar sesión"
                  : "Iniciar sesión"}
              </span>

            </button>

          </div>

        </div>

      )}

      {/* ======================================
          MODAL LOGIN
      ====================================== */}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
        />
      )}

    </header>
  );
}