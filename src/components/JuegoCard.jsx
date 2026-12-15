import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { Mutation } from "react-apollo";
import { ELIMINAR_JUEGO } from "../mutations";

export default function JuegoCard({ juego, showToast, from }) {
  const auth = useAuth();
  const navigate = useNavigate();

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
        <h3>{juego.Nombre}</h3>
      </Link>

      {auth.isLogged && (
        <div className="juego-card-acciones">
          <button
            type="button"
            className="admin-edit-btn"
            onClick={() => navigate(`/ps5/${juego.Id}/editar`)}
            aria-label={`Editar ${juego.Nombre}`}
          >
            ✏️
          </button>

          <Mutation mutation={ELIMINAR_JUEGO}>
            {(eliminarJuego) => (
              <button
                type="button"
                className="admin-delete-btn"
                aria-label={`Eliminar ${juego.Nombre}`}
                onClick={async () => {
                  if (!window.confirm(`¿Eliminar "${juego.Nombre}"?`)) return;
                  try {
                    const res = await eliminarJuego({
                      variables: { Id: juego.Id },
                    });
                    if (res.data?.eliminarJuegoPS5) {
                      showToast("Juego eliminado");
                      window.location.reload();
                    } else {
                      showToast("No se pudo eliminar el juego");
                    }
                  } catch (err) {
                    console.error(err);
                    showToast("Error eliminando el juego");
                  }
                }}
              >
                🗑️
              </button>
            )}
          </Mutation>
        </div>
      )}
    </article>
  );
}
