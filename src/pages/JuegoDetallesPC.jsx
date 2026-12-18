import { Query, Mutation } from "react-apollo";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { GET_JUEGO_PC, GET_CATALOGO_PC } from "../graphql";
import { ELIMINAR_JUEGO_PC } from "../mutations";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";

import {
  FaDesktop,
  FaCalendarAlt,
  FaShoppingCart,
  FaCheckCircle,
  FaPen,
  FaTrash,
  FaArrowLeft,
  FaHdd,
} from "react-icons/fa";

// ==========================================
// NORMALIZAR TEXTO Y REQUISITOS
// ==========================================

const normalizarTexto = (txt) =>
  txt ? txt.replace(/\\n/g, "\n") : "";

const procesarRequisitos = (txt) => {
  if (!txt) return "";

  const lineas = normalizarTexto(txt).split(/\r?\n/);
  const resultado = [];

  lineas.forEach((linea) => {
    const l = linea.trim();

    if (/^recomendado/i.test(l)) {
      if (
        resultado.length > 0 &&
        resultado[resultado.length - 1] !== ""
      ) {
        resultado.push("");
      }
      resultado.push(l);
    } else if (l !== "") {
      resultado.push(l);
    }
  });

  return resultado.join("\n");
};

export default function JuegoDetallesPC({ showToast }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();

  const { addToCart, removeFromCart, cartItems } = useCart();

  const volver = location.state?.from || "/pc";

  const estaEnCarrito = (juegoId) => {
    return cartItems.some(
      (item) =>
        String(item.id) === String(juegoId) &&
        item.tipo === "pc"
    );
  };

  const agregarAlCarrito = (juego) => {
    if (estaEnCarrito(juego.Id)) {
      showToast?.("Este juego ya está en el carrito");
      return;
    }

    const resultado = addToCart({
      id: juego.Id,
      tipo: "pc",
      nombre: juego.Nombre,
      portada: juego.Portada || "",
      anno: juego.AnnoAct || null,
      tamano: juego.TamanoFormateado || "",
    });

    if (resultado?.status === "added") {
      showToast?.("Juego añadido al carrito");
    } else if (resultado?.status === "duplicate") {
      showToast?.("Este juego ya está en el carrito");
    } else {
      showToast?.("No se pudo añadir el juego");
    }
  };

  return (
    <div className="detalle-neon-page">
      <div className="detalle-neon-fondo" aria-hidden="true">
        <img src="/tienda-fondo.png" alt="" />
      </div>

      <Query
        query={GET_JUEGO_PC}
        variables={{ id: Number(id) }}
        fetchPolicy="network-only"
      >
        {({ loading, error, data }) => {
          if (loading) {
            return (
              <p className="detalle-neon-estado">Cargando juego...</p>
            );
          }

          if (error) {
            return (
              <p className="detalle-neon-estado detalle-neon-estado-error">
                Error cargando el juego
              </p>
            );
          }

          const juego = data?.juegoPC;

          if (!juego) {
            return (
              <p className="detalle-neon-estado">
                No se encontró el juego.
              </p>
            );
          }

          const enCarrito = estaEnCarrito(juego.Id);

          return (
            <div className="detalle-neon">
              <div className="detalle-neon-layout">
                {/* PORTADA */}
                <div className="detalle-neon-col-izq">
                  <div className="detalle-neon-portada">
                    {juego.Portada ? (
                      <img src={juego.Portada} alt={juego.Nombre} />
                    ) : (
                      <div className="detalle-neon-sin-portada">
                        Sin portada
                      </div>
                    )}
                  </div>
                </div>

                {/* INFORMACIÓN */}
                <div className="detalle-neon-col-der">
                  <div className="detalle-neon-plataforma">
                    <FaDesktop />
                    <span>PC</span>
                  </div>

                  <h1 className="detalle-neon-titulo">{juego.Nombre}</h1>

                  <div className="detalle-neon-datos">
                    <div className="detalle-neon-dato">
                      <FaDesktop className="detalle-neon-dato-icono" />
                      <span className="detalle-neon-dato-label">
                        Plataforma:
                      </span>
                      <span className="detalle-neon-dato-valor">PC</span>
                    </div>

                    <div className="detalle-neon-dato">
                      <FaCalendarAlt className="detalle-neon-dato-icono" />
                      <span className="detalle-neon-dato-label">
                        Lanzamiento:
                      </span>
                      <span className="detalle-neon-dato-valor">
                        {juego.AnnoAct || "—"}
                      </span>
                    </div>

                    <div className="detalle-neon-dato">
                      <FaHdd className="detalle-neon-dato-icono" />
                      <span className="detalle-neon-dato-label">
                        Tamaño:
                      </span>
                      <span className="detalle-neon-dato-valor">
                        {juego.TamanoFormateado || "—"}
                      </span>
                    </div>
                  </div>

                  <div className="detalle-neon-descripcion">
                    <h2 className="detalle-neon-descripcion-titulo">
                      Descripción
                    </h2>
                    <p className="detalle-neon-descripcion-texto">
                      {normalizarTexto(juego.Sinopsis) || "Sin sinopsis."}
                    </p>
                  </div>

                  <div className="detalle-neon-descripcion">
                    <h2 className="detalle-neon-descripcion-titulo">
                      Requisitos
                    </h2>
                    <p className="detalle-neon-descripcion-texto">
                      {procesarRequisitos(juego.Requisitos) || "Sin requisitos."}
                    </p>
                  </div>

                  <div className="detalle-neon-acciones">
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
                          <FaCheckCircle /> Ver en el Carrito
                        </>
                      ) : (
                        <>
                          <FaShoppingCart /> Agregar al Carrito
                        </>
                      )}
                    </button>

                    {auth.isLogged && (
                      <>
                        <button
                          type="button"
                          className="detalle-neon-btn detalle-neon-btn-azul"
                          onClick={() => navigate(`/pc/${juego.Id}/editar`)}
                        >
                          <FaPen /> Editar Juego
                        </button>

                        <Mutation mutation={ELIMINAR_JUEGO_PC}>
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
                                    variables: { id: juego.Id },
                                    refetchQueries: [
                                      {
                                        query: GET_CATALOGO_PC,
                                        variables: {
                                          page: 1,
                                          limit: 100,
                                        },
                                      },
                                    ],
                                  });

                                  if (res.data?.eliminarJuegoPC) {
                                    removeFromCart(juego.Id, "pc");
                                    showToast?.("Juego eliminado");
                                    navigate("/pc");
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
                              <FaTrash /> Eliminar
                            </button>
                          )}
                        </Mutation>
                      </>
                    )}
                  </div>

                  <div className="detalle-neon-volver">
                    <Link to={volver} className="detalle-neon-btn-volver">
                      <FaArrowLeft /> Volver al Catálogo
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