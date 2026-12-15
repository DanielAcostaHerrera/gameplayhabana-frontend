import { Link } from "react-router-dom";

export default function BotonInfoNegocio() {
  return (
    <Link
      to="/info-negocio"
      className="btn-info-negocio"
      aria-label="Información del negocio"
      title="Información del negocio"
    >
      ❓
    </Link>
  );
}