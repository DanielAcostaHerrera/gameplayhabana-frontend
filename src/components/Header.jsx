import { NavLink } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { useState } from "react";
import LoginModal from "./LoginModal";

export default function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const auth = useAuth();

  return (
    <header className="site-header">
      <div className="header-container header-bar">
        <NavLink to="/" className="header-logo">
          <img src="/logo.png" alt="Gameplay Habana" />
        </NavLink>

        <span className="header-divider" aria-hidden="true" />

        <NavLink to="/" className="marca">
          Gameplay Habana
        </NavLink>

        <NavLink
          to="/info-negocio"
          className="btn-info-negocio"
          aria-label="Información del negocio"
          title="Información del negocio"
        >
          ❓
        </NavLink>

        <button
          onClick={() => {
            if (auth.isLogged) auth.logout();
            else setShowLogin(true);
          }}
          className="admin-lock-desktop"
          aria-label={auth.isLogged ? "Cerrar sesión" : "Entrar"}
        >
          {auth.isLogged ? "🔓" : "🔐"}
        </button>
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </header>
  );
}