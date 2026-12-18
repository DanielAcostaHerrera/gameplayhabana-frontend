import { Query, Mutation } from "react-apollo";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import { GET_JUEGO, GET_JUEGOS } from "../graphql";
import { ELIMINAR_JUEGO } from "../mutations";
import { useAuth } from "../AuthContext";
import { useCart } from "../context/CartContext";

import {
  FaPlaystation,
  FaCalendarAlt,
  FaShoppingCart,
  FaCheckCircle,
  FaPen,
  FaTrash,
  FaArrowLeft,
} from "react-icons/fa";

export default function JuegoDetalles({ showToast }) {
  const { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();

  const auth = useAuth();

  // ==========================================
  // SISTEMA DE CARRITO
  // ==========================================

  const {
    addToCart,
    isInCart,
    removeFromCart,
  } = useCart();

  const volver = location.state?.from || "/ps5";

  // ==========================================
  // AGREGAR JUEGO AL CARRITO
  // ==========================================

  const agregarAlCarrito = (juego) => {
    const resultado = addToCart(juego);

    if (resultado.status === "added") {
      showToast?.("Juego añadido al carrito");
    } else if (resultado.status === "duplicate") {
      showToast?.("Este juego ya está en el carrito");
    } else {
      showToast?.("No se pudo añadir el juego");
    }
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="detalle-neon-page">

      {/* FONDO */}

      <div
        className="detalle-neon-fondo"
        aria-hidden="true"
      >
        <img src="/tienda-fondo.png" alt="" />
      </div>

      {/* CONSULTA GRAPHQL */}

      <Query
        query={GET_JUEGO}
        variables={{ Id: Number(id) }}
        fetchPolicy="network-only"
      >
        {({ loading, error, data }) => {
          if (loading) {
            return (
              <p className="detalle-neon-estado">
                Cargando juego...
              </p>
            );
          }

          if (error) {
            return (
              <p className="detalle-neon-estado detalle-neon-estado-error">
                Error cargando el juego
              </p>
            );
          }

          const juego = data?.juegoPS5;

          if (!juego) {
            return (
              <p className="detalle-neon-estado">
                No se encontró el juego.
              </p>
            );
          }

          const enCarrito = isInCart(juego.Id);

          return (
            <div className="detalle-neon">

              <div className="detalle-neon-layout">

                {/* ======================================
                    PORTADA
                ====================================== */}

                <div className="detalle-neon-col-izq">

                  <div className="detalle-neon-portada">

                    {juego.Portada ? (
                      <img
                        src={juego.Portada}
                        alt={juego.Nombre}
                      />
                    ) : (
                      <div className="detalle-neon-sin-portada">
                        Sin portada
                      </div>
                    )}

                  </div>

                </div>

                {/* ======================================
                    INFORMACIÓN
                ====================================== */}

                <div className="detalle-neon-col-der">

                  {/* PLATAFORMA */}

                  <div className="detalle-neon-plataforma">
                    <FaPlaystation />
                    <span>PS5</span>
                  </div>

                  {/* TÍTULO */}

                  <h1 className="detalle-neon-titulo">
                    {juego.Nombre}
                  </h1>

                  {/* DATOS */}

                  <div className="detalle-neon-datos">

                    <div className="detalle-neon-dato">

                      <FaPlaystation
                        className="detalle-neon-dato-icono"
                      />

                      <span className="detalle-neon-dato-label">
                        Plataforma:
                      </span>

                      <span className="detalle-neon-dato-valor">
                        PlayStation 5
                      </span>

                    </div>

                    <div className="detalle-neon-dato">

                      <FaCalendarAlt
                        className="detalle-neon-dato-icono"
                      />

                      <span className="detalle-neon-dato-label">
                        Lanzamiento:
                      </span>

                      <span className="detalle-neon-dato-valor">
                        {juego.AnnoAct || "—"}
                      </span>

                    </div>

                  </div>

                  {/* ======================================
                      DESCRIPCIÓN
                  ====================================== */}

                  <div className="detalle-neon-descripcion">

                    <h2 className="detalle-neon-descripcion-titulo">
                      Descripción
                    </h2>

                    <p className="detalle-neon-descripcion-texto">
                      {juego.Sinopsis?.trim() || "Sin sinopsis."}
                    </p>

                  </div>

                  {/* ======================================
                      BOTONES DE ACCIÓN
                  ====================================== */}

                  <div className="detalle-neon-acciones">

                    {/* CARRITO: DISPONIBLE PARA TODOS */}

                    <button
                      type="button"
                      className="detalle-neon-btn detalle-neon-btn-verde"
                      onClick={() => {
                        if (enCarrito) {
                          navigate("/carrito");
                        } else {
                          agregarAlCarrito(juego);
                        }
                      }}
                    >
                      {enCarrito ? (
                        <>
                          <FaCheckCircle />
                          Ver en el Carrito
                        </>
                      ) : (
                        <>
                          <FaShoppingCart />
                          Agregar al Carrito
                        </>
                      )}
                    </button>

                    {/* ======================================
                        BOTONES ADMINISTRATIVOS
                    ====================================== */}

                    {auth.isLogged && (
                      <>

                        {/* EDITAR */}

                        <button
                          type="button"
                          className="detalle-neon-btn detalle-neon-btn-azul"
                          onClick={() =>
                            navigate(`/ps5/${juego.Id}/editar`)
                          }
                        >
                          <FaPen />
                          Editar Juego
                        </button>

                        {/* ELIMINAR */}

                        <Mutation mutation={ELIMINAR_JUEGO}>
                          {(eliminarJuego) => (

                            <button
                              type="button"
                              className="detalle-neon-btn detalle-neon-btn-rojo"
                              onClick={async () => {
                                if (
                                  !window.confirm(
                                    `¿Eliminar "${juego.Nombre}"?`
                                  )
                                ) {
                                  return;
                                }

                                try {
                                  const res = await eliminarJuego({
                                    variables: {
                                      Id: juego.Id,
                                    },

                                    refetchQueries: [
                                      {
                                        query: GET_JUEGOS,
                                        variables: {
                                          page: 1,
                                          limit: 100,
                                          nombre: null,
                                        },
                                      },
                                    ],
                                  });

                                  if (res.data?.eliminarJuegoPS5) {

                                    // QUITAR DEL CARRITO LOCAL
                                    removeFromCart(juego.Id);

                                    showToast?.("Juego eliminado");

                                    navigate("/ps5");

                                  } else {
                                    showToast?.(
                                      "No se pudo eliminar el juego"
                                    );
                                  }

                                } catch (err) {
                                  console.error(err);

                                  showToast?.(
                                    "Error eliminando el juego"
                                  );
                                }
                              }}
                            >
                              <FaTrash />
                              Eliminar
                            </button>

                          )}
                        </Mutation>

                      </>
                    )}

                  </div>

                  {/* ======================================
                      VOLVER
                  ====================================== */}

                  <div className="detalle-neon-volver">

                    <Link
                      to={volver}
                      className="detalle-neon-btn-volver"
                    >
                      <FaArrowLeft />
                      Volver al Catálogo
                    </Link>

                  </div>

                </div>

              </div>

            </div>
          );
        }}
      </Query>

    </div>
  );
}