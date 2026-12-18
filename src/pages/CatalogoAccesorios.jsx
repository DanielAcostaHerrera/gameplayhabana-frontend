import { useState } from "react";
import { Query } from "react-apollo";
import {
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { GET_ACCESORIOS } from "../graphql";
import AccesorioCard from "../components/AccesorioCard";
import Paginacion from "../components/Paginacion";
import { useAuth } from "../AuthContext";

import {
  FaSearch,
  FaTrash,
  FaPlus,
  FaShoppingBag,
} from "react-icons/fa";

const LIMITE = 100;

export default function CatalogoAccesorios({ showToast }) {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();

  const [searchParams, setSearchParams] = useSearchParams();

  // ==========================================
  // ESTADO DE BÚSQUEDA Y PAGINACIÓN
  // ==========================================

  const pageParam = Number(searchParams.get("page"));

  const page =
    Number.isSafeInteger(pageParam) && pageParam > 0
      ? pageParam
      : 1;

  const titulo = searchParams.get("titulo") || "";

  const [draftTitulo, setDraftTitulo] = useState(titulo);

  // ==========================================
  // BUSCAR ACCESORIOS
  // ==========================================

  const buscar = () => {
    const texto = draftTitulo.trim();

    const params = {
      page: "1",
    };

    if (texto) {
      params.titulo = texto;
    }

    setSearchParams(params);
  };

  // ==========================================
  // LIMPIAR BÚSQUEDA
  // ==========================================

  const limpiar = () => {
    setDraftTitulo("");

    setSearchParams({
      page: "1",
    });
  };

  // ==========================================
  // CAMBIAR PÁGINA
  // ==========================================

  const cambiarPagina = (nuevaPagina) => {
    const pagina =
      Number.isSafeInteger(nuevaPagina) && nuevaPagina > 0
        ? nuevaPagina
        : 1;

    const params = {
      page: String(pagina),
    };

    if (titulo.trim()) {
      params.titulo = titulo.trim();
    }

    setSearchParams(params);
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="catalogo-neon-page">

      {/* ======================================
          FONDO
      ====================================== */}

      <div
        className="catalogo-neon-fondo"
        aria-hidden="true"
      >
        <img
          src="/accesorios-fondo.png"
          alt=""
        />
      </div>

      <div className="catalogo-neon">

        {/* ======================================
            CABECERA
        ====================================== */}

        <header className="catalogo-neon-header">

          <h1 className="catalogo-neon-titulo">
            <FaShoppingBag
              aria-hidden="true"
              style={{
                marginRight: "12px",
                color: "#00e5ff",
              }}
            />
            Catálogo de Accesorios
          </h1>

          <p className="catalogo-neon-subtitulo">
            Descubre nuestra selección de consolas,
            mandos y accesorios para videojuegos.
          </p>

        </header>

        {/* ======================================
            BOTONES ADMINISTRATIVOS
        ====================================== */}

        {auth.isLogged && (

          <div className="catalogo-neon-admin">

            <button
              type="button"
              className="catalogo-neon-btn catalogo-neon-btn-admin"
              onClick={() =>
                navigate("/accesorios/nuevo")
              }
            >
              <FaPlus />
              Añadir accesorio
            </button>

          </div>

        )}

        {/* ======================================
            BÚSQUEDA
        ====================================== */}

        <form
          className="catalogo-neon-busqueda"
          onSubmit={(e) => {
            e.preventDefault();
            buscar();
          }}
        >

          {/* CAMPO DE BÚSQUEDA */}

          <div className="catalogo-neon-busqueda-campo">

            <FaSearch
              className="catalogo-neon-busqueda-icono"
            />

            <input
              id="buscar-accesorio"
              className="catalogo-neon-input"
              type="search"
              value={draftTitulo}
              onChange={(e) =>
                setDraftTitulo(e.target.value)
              }
              placeholder="Buscar accesorios por título"
              aria-label="Buscar accesorios por título"
            />

          </div>

          {/* BOTÓN BUSCAR */}

          <button
            type="submit"
            className="catalogo-neon-btn catalogo-neon-btn-buscar"
          >
            <FaSearch />
            Buscar
          </button>

          {/* BOTÓN LIMPIAR */}

          <button
            type="button"
            className="catalogo-neon-btn catalogo-neon-btn-limpiar"
            onClick={limpiar}
          >
            <FaTrash />
            Limpiar
          </button>

        </form>

        {/* ======================================
            CONSULTA GRAPHQL
        ====================================== */}

        <Query
          query={GET_ACCESORIOS}
          variables={{
            page,
            limit: LIMITE,
            titulo: titulo.trim() || null,
          }}
          fetchPolicy="network-only"
        >
          {({ loading, error, data }) => {

            // ==================================
            // CARGANDO
            // ==================================

            if (loading) {
              return (
                <p className="catalogo-neon-estado">
                  Cargando accesorios...
                </p>
              );
            }

            // ==================================
            // ERROR
            // ==================================

            if (error) {
              return (
                <p className="catalogo-neon-estado catalogo-neon-estado-error">
                  Error: {error.message}
                </p>
              );
            }

            // ==================================
            // DATOS
            // ==================================

            const accesorios =
              data?.accesorios?.accesorios || [];

            const total =
              data?.accesorios?.total || 0;

            const totalPages = Math.max(
              1,
              Math.ceil(total / LIMITE)
            );

            return (
              <>

                {/* ==================================
                    CONTADOR DE ACCESORIOS
                ================================== */}

                <div className="catalogo-neon-contador">

                  <span
                    className="catalogo-neon-contador-linea"
                    aria-hidden="true"
                  />

                  <span className="catalogo-neon-contador-texto">
                    {total}{" "}
                    {total === 1
                      ? "accesorio"
                      : "accesorios"}
                  </span>

                  <span
                    className="catalogo-neon-contador-linea"
                    aria-hidden="true"
                  />

                </div>

                {/* ==================================
                    LISTADO DE ACCESORIOS
                ================================== */}

                {accesorios.length === 0 ? (

                  <p className="catalogo-neon-vacio">
                    {total > 0
                      ? "No hay accesorios en esta página."
                      : titulo.trim()
                        ? "No hay accesorios con ese título."
                        : "Todavía no hay accesorios disponibles."}
                  </p>

                ) : (

                  <div className="catalogo-neon-grid">

                    {accesorios.map((accesorio) => (

                      <AccesorioCard
                        key={accesorio.Id}
                        accesorio={accesorio}
                        showToast={showToast}
                        from={
                          location.pathname +
                          location.search
                        }
                      />

                    ))}

                  </div>

                )}

                {/* ==================================
                    PAGINACIÓN
                ================================== */}

                {totalPages > 1 && (

                  <Paginacion
                    page={Math.min(page, totalPages)}
                    totalPages={totalPages}
                    onPageChange={cambiarPagina}
                  />

                )}

              </>
            );
          }}
        </Query>

      </div>

    </div>
  );
}