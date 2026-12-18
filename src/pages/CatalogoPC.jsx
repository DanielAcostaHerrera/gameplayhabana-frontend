import { useState } from "react";
import { Query } from "react-apollo";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { GET_CATALOGO_PC, GET_JUEGOS_PC } from "../graphql";
import JuegoPCCard from "../components/JuegoPCCard";
import Paginacion from "../components/Paginacion";
import { useAuth } from "../AuthContext";
import { FaSearch, FaTrash, FaPlus } from "react-icons/fa";

const LIMITE = 100;

export default function CatalogoPC({ showToast }) {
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

  const hayFiltros = nombre.trim() !== "";
  const query = hayFiltros ? GET_JUEGOS_PC : GET_CATALOGO_PC;

  return (
    <div className="catalogo-neon-page">
      {/* FONDO DE LA TIENDA A TODO EL ANCHO */}
      <div className="catalogo-neon-fondo" aria-hidden="true">
        <img src="/tienda-fondo.png" alt="" />
      </div>

      <div className="catalogo-neon">
        {/* CABECERA */}
        <header className="catalogo-neon-header">
          <h1 className="catalogo-neon-titulo">
            <span aria-hidden="true">💻</span> Catálogo PC
          </h1>
          <p className="catalogo-neon-subtitulo">
            Explora nuestra colección de juegos para PC
          </p>
        </header>

        {/* BOTONES ADMIN */}
        {auth.isLogged && (
          <div className="catalogo-neon-admin">
            <button
              type="button"
              className="catalogo-neon-btn catalogo-neon-btn-admin"
              onClick={() => navigate("/pc/nuevo")}
            >
              <FaPlus /> Añadir juego
            </button>
          </div>
        )}

        {/* BÚSQUEDA Y LIMPIAR */}
        <form
          className="catalogo-neon-busqueda"
          onSubmit={(e) => {
            e.preventDefault();
            buscar();
          }}
        >
          <div className="catalogo-neon-busqueda-campo">
            <FaSearch className="catalogo-neon-busqueda-icono" />
            <input
              id="buscar-nombre"
              className="catalogo-neon-input"
              type="search"
              value={draftNombre}
              onChange={(e) => setDraftNombre(e.target.value)}
              placeholder="Buscar por nombre"
              aria-label="Buscar por nombre"
            />
          </div>

          <button
            type="submit"
            className="catalogo-neon-btn catalogo-neon-btn-buscar"
          >
            <FaSearch /> Buscar
          </button>

          <button
            type="button"
            className="catalogo-neon-btn catalogo-neon-btn-limpiar"
            onClick={limpiar}
          >
            <FaTrash /> Limpiar
          </button>
        </form>

        <Query
          query={query}
          variables={{
            page,
            limit: LIMITE,
            ...(hayFiltros ? { nombre: nombre.trim() } : {}),
          }}
          fetchPolicy="network-only"
        >
          {({ loading, error, data }) => {
            if (loading)
              return <p className="catalogo-neon-estado">Cargando juegos…</p>;
            if (error)
              return (
                <p className="catalogo-neon-estado catalogo-neon-estado-error">
                  Error: {error.message}
                </p>
              );

            const resultado = hayFiltros
              ? data?.catalogoFiltradoPC
              : data?.catalogoPC;

            const juegos = resultado?.juegos || [];
            const total = resultado?.total || 0;
            const totalPages = Math.max(1, Math.ceil(total / LIMITE));

            return (
              <>
                {/* CONTADOR */}
                <div className="catalogo-neon-contador">
                  <span
                    className="catalogo-neon-contador-linea"
                    aria-hidden="true"
                  />
                  <span className="catalogo-neon-contador-texto">
                    {total} {total === 1 ? "juego" : "juegos"}
                  </span>
                  <span
                    className="catalogo-neon-contador-linea"
                    aria-hidden="true"
                  />
                </div>

                {juegos.length === 0 ? (
                  <p className="catalogo-neon-vacio">
                    No hay juegos con ese nombre.
                  </p>
                ) : (
                  <div className="catalogo-neon-grid">
                    {juegos.map((juego) => (
                      <JuegoPCCard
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
    </div>
  );
}