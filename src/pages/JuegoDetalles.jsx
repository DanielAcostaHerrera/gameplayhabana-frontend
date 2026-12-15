import { Query } from "react-apollo";
import { Link, useLocation, useParams } from "react-router-dom";
import { GET_JUEGO } from "../graphql";

export default function JuegoDetalles() {
  const { id } = useParams();
  const location = useLocation();
  const volver = location.state?.from || "/ps5";

  return (
    <Query query={GET_JUEGO} variables={{ Id: Number(id) }} fetchPolicy="network-only">
      {({ loading, error, data }) => {
        if (loading) return <p className="catalogo-status">Cargando juego…</p>;
        if (error) return <p className="catalogo-status catalogo-status--error">Error cargando el juego</p>;

        const juego = data?.juegoPS5;
        if (!juego) return <p className="catalogo-status">No se encontró el juego.</p>;

        return (
          <div className="ver-wrapper">
            <Link to={volver} className="volver-link">
              Volver al catálogo
            </Link>

            <div className="detalle-layout">
              <div className="detalle-portada">
                {juego.Portada ? (
                  <img src={juego.Portada} alt={juego.Nombre} />
                ) : (
                  <div className="juego-sin-portada portada-vacia">Sin portada</div>
                )}
              </div>

              <div className="detalle-info">
                <h2 className="ver-titulo">{juego.Nombre}</h2>

                {juego.AnnoAct ? (
                  <p className="ver-anno">Año {juego.AnnoAct}</p>
                ) : null}
              </div>
            </div>

            <div className="ver-descripcion">
              <h3>Sinopsis</h3>
              <p>{juego.Sinopsis?.trim() || "Sin sinopsis."}</p>
            </div>
          </div>
        );
      }}
    </Query>
  );
}
