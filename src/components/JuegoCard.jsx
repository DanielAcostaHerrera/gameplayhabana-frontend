
import { Link } from "react-router-dom";

export default function JuegoCard({ juego, from }) {
  return (
    <article className="juego-card">
      <Link
        to={`/ps5/${juego.Id}`}
        state={{ from }}
        className="juego-card-link"
      >
        <div className="juego-portada">
          {juego.Portada ? (
            <img src={juego.Portada} alt={juego.Nombre} />
          ) : (
            <div className="juego-sin-portada">Sin portada</div>
          )}
        </div>

        <div className="juego-card-titulo">
          <h3>{juego.Nombre}</h3>
          <span className="juego-card-flechas" aria-hidden="true">
            ❯❯
          </span>
        </div>
      </Link>
    </article>
  );
}

