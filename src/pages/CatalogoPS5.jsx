import { useState } from "react";
import { Query } from "react-apollo";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { GET_JUEGOS } from "../graphql";
import JuegoCard from "../components/JuegoCard";
import Paginacion from "../components/Paginacion";
import { useAuth } from "../AuthContext";

const LIMITE = 100;

export default function CatalogoPS5({ showToast }) {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [nombre, setNombre] = useState(searchParams.get("nombre") || "");
  const [draftNombre, setDraftNombre] = useState(nombre);

  const buscar = () => {
    const texto = draftNombre.trim();
    setNombre(texto);
    setPage(1);
    const params = { page: "1" };
    if (texto) params.nombre = texto;
    setSearchParams(params);
  };

  const limpiar = () => {
    setDraftNombre("");
    setNombre("");
    setPage(1);
    setSearchParams({ page: "1" });
  };

  return (
    <div className="catalogo-container">
      <header className="catalogo-header">
        <h2 className="catalogo-titulo">
          <span className="catalogo-titulo-icono" aria-hidden="true">🎮</span>
          Catálogo PS5
        </h2>
        <p className="catalogo-subtitulo">
          Explora nuestra colección de juegos para PlayStation 5
        </p>
      </header>

      {auth.isLogged && (
        <div className="catalogo-acciones">
          <button
            type="button"
            className="btn-dark"
            onClick={() => navigate("/ps5/nuevo")}
          >
            Añadir juego
          </button>
        </div>
      )}

      <form
        className="busqueda-barra"
        onSubmit={(e) => {
          e.preventDefault();
          buscar();
        }}
      >
        <label htmlFor="buscar-nombre">Nombre</label>
        <input
          id="buscar-nombre"
          className="filtro-input"
          type="search"
          value={draftNombre}
          onChange={(e) => setDraftNombre(e.target.value)}
          placeholder="Buscar por nombre"
        />
        <button type="submit" className="btn-dark">
          Buscar
        </button>
        <button type="button" className="btn-dark" onClick={limpiar}>
          Limpiar
        </button>
      </form>

      <Query
        query={GET_JUEGOS}
        variables={{
          page,
          limit: LIMITE,
          nombre: nombre.trim() || null,
        }}
        fetchPolicy="network-only"
      >
        {({ loading, error, data }) => {
          if (loading) return <p>Cargando juegos…</p>;
          if (error) return <p>Error: {error.message}</p>;

          const juegos = data?.juegosPS5?.juegos || [];
          const total = data?.juegosPS5?.total || 0;
          const totalPages = Math.max(1, Math.ceil(total / LIMITE));

          return (
            <>
              <p className="catalogo-total">
                {total} {total === 1 ? "juego" : "juegos"}
              </p>

              {juegos.length === 0 ? (
                <p className="catalogo-vacio">No hay juegos con ese nombre.</p>
              ) : (
                <div className="juegos-grid">
                  {juegos.map((juego) => (
                    <JuegoCard
                      key={juego.Id}
                      juego={juego}
                      showToast={showToast}
                      from={location.pathname + location.search}
                    />
                  ))}
                </div>
              )}

              <Paginacion
                page={page}
                totalPages={totalPages}
                onPageChange={(p) => {
                  setPage(p);
                  const params = {
                    ...Object.fromEntries(searchParams.entries()),
                    page: String(p),
                  };
                  setSearchParams(params);
                }}
              />
            </>
          );
        }}
      </Query>
    </div>
  );
}