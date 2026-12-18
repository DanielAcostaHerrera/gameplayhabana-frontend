import { Link } from "react-router-dom";

export default function AccesorioCard({ accesorio, from }) {
  return (
    <article className="juego-card">
      <Link
        to={`/accesorios/${accesorio.Id}`}
        state={{ from }}
        className="juego-card-link"
      >
        <div className="juego-portada">
          {accesorio.Foto ? (
            <img
              src={accesorio.Foto}
              alt={accesorio.Titulo}
              loading="lazy"
            />
          ) : (
            <div className="juego-sin-portada">
              Sin foto
            </div>
          )}
        </div>

        <h3>{accesorio.Titulo}</h3>

        <p className="accesorio-card-precio">
          {accesorio.Precio}
        </p>
      </Link>
    </article>
  );
}