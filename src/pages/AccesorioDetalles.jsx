import { Query, Mutation } from "react-apollo";

import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import { GET_ACCESORIO, GET_ACCESORIOS } from "../graphql";
import { ELIMINAR_ACCESORIO } from "../mutations";

import { useAuth } from "../AuthContext";
import { useCart } from "../context/CartContext";

import {
  FaShoppingBag,
  FaTag,
  FaShoppingCart,
  FaCheckCircle,
  FaPen,
  FaTrash,
  FaArrowLeft,
} from "react-icons/fa";

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function AccesorioDetalles({ showToast }) {
  const { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();

  const auth = useAuth();

  // ==========================================
  // SISTEMA DE CARRITO
  // ==========================================

  const {
    cartItems,
    addToCart,
  } = useCart();

  const volver = location.state?.from || "/accesorios";

  // ==========================================
  // COMPROBAR SI ESTÁ EN EL CARRITO
  // ==========================================

  const estaEnCarrito = (accesorioId) => {
    return cartItems.some(
      (item) =>
        String(item.id) === String(accesorioId) &&
        item.tipo === "accesorio"
    );
  };

  // ==========================================
  // AGREGAR ACCESORIO AL CARRITO
  // ==========================================

  const agregarAlCarrito = (accesorio) => {
    if (estaEnCarrito(accesorio.Id)) {
      showToast?.("Este accesorio ya está en el carrito");
      return;
    }

    const resultado = addToCart({
      id: accesorio.Id,
      tipo: "accesorio",
      nombre: accesorio.Titulo,
      portada: accesorio.Foto || "",
      precio: accesorio.Precio,
    });

    if (resultado?.status === "added") {
      showToast?.("Accesorio añadido al carrito");
    } else if (resultado?.status === "duplicate") {
      showToast?.("Este accesorio ya está en el carrito");
    } else {
      showToast?.("No se pudo añadir el accesorio");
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
        <img
          src="/accesorios-fondo.png"
          alt=""
        />
      </div>

      {/* ======================================
          CONSULTA GRAPHQL
      ====================================== */}

      <Query
        query={GET_ACCESORIO}
        variables={{
          Id: Number(id),
        }}
        fetchPolicy="network-only"
      >
        {({ loading, error, data }) => {

          // ==================================
          // CARGANDO
          // ==================================

          if (loading) {
            return (
              <p className="detalle-neon-estado">
                Cargando accesorio...
              </p>
            );
          }

          // ==================================
          // ERROR
          // ==================================

          if (error) {
            return (
              <p className="detalle-neon-estado detalle-neon-estado-error">
                Error cargando el accesorio: {error.message}
              </p>
            );
          }

          // ==================================
          // DATOS
          // ==================================

          const accesorio = data?.accesorio;

          if (!accesorio) {
            return (
              <p className="detalle-neon-estado">
                No se encontró el accesorio.
              </p>
            );
          }

          const enCarrito = estaEnCarrito(accesorio.Id);

          return (
            <div className="detalle-neon">

              <div className="detalle-neon-layout">

                {/* ======================================
                    COLUMNA IZQUIERDA: FOTO
                ====================================== */}

                <div className="detalle-neon-col-izq">

                  <div className="detalle-neon-portada">

                    {accesorio.Foto ? (
                      <img
                        src={accesorio.Foto}
                        alt={accesorio.Titulo}
                      />
                    ) : (
                      <div className="detalle-neon-sin-portada">
                        Sin foto
                      </div>
                    )}

                  </div>

                </div>

                {/* ======================================
                    COLUMNA DERECHA
                ====================================== */}

                <div className="detalle-neon-col-der">

                  {/* CATEGORÍA */}

                  <div className="detalle-neon-plataforma">
                    <FaShoppingBag />
                    <span>ACCESORIOS</span>
                  </div>

                  {/* TÍTULO */}

                  <h1 className="detalle-neon-titulo">
                    {accesorio.Titulo}
                  </h1>

                  {/* ======================================
                      INFORMACIÓN DEL ACCESORIO
                  ====================================== */}

                  <div className="detalle-neon-datos">

                    {/* CATEGORÍA */}

                    <div className="detalle-neon-dato">

                      <FaShoppingBag
                        className="detalle-neon-dato-icono"
                      />

                      <span className="detalle-neon-dato-label">
                        Categoría:
                      </span>

                      <span className="detalle-neon-dato-valor">
                        Accesorios
                      </span>

                    </div>

                    {/* PRECIO */}

                    <div className="detalle-neon-dato">

                      <FaTag
                        className="detalle-neon-dato-icono"
                      />

                      <span className="detalle-neon-dato-label">
                        Precio:
                      </span>

                      <span className="detalle-neon-dato-valor">
                        {accesorio.Precio || "Consultar"}
                      </span>

                    </div>

                  </div>

                  {/* ======================================
                      DETALLES
                  ====================================== */}

                  <div className="detalle-neon-descripcion">

                    <h2 className="detalle-neon-descripcion-titulo">
                      Detalles del accesorio
                    </h2>

                    <p className="detalle-neon-descripcion-texto">
                      {accesorio.Detalles?.trim() ||
                        "No hay detalles disponibles."}
                    </p>

                  </div>

                  {/* ======================================
                      BOTONES DE ACCIÓN
                  ====================================== */}

                  <div className="detalle-neon-acciones">

                    {/* ==================================
                        CARRITO
                    ================================== */}

                    <button
                      type="button"
                      className="detalle-neon-btn detalle-neon-btn-verde"
                      onClick={() => {
                        if (enCarrito) {
                          navigate("/carrito");
                        } else {
                          agregarAlCarrito(accesorio);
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

                    {/* ==================================
                        BOTONES ADMINISTRATIVOS
                    ================================== */}

                    {auth.isLogged && (
                      <>

                        {/* EDITAR */}

                        <button
                          type="button"
                          className="detalle-neon-btn detalle-neon-btn-azul"
                          onClick={() =>
                            navigate(
                              `/accesorios/${accesorio.Id}/editar`
                            )
                          }
                        >
                          <FaPen />
                          Editar Accesorio
                        </button>

                        {/* ==================================
                            ELIMINAR
                        ================================== */}

                        <Mutation mutation={ELIMINAR_ACCESORIO}>
                          {(eliminarAccesorio) => (

                            <button
                              type="button"
                              className="detalle-neon-btn detalle-neon-btn-rojo"
                              onClick={async () => {

                                const confirmar = window.confirm(
                                  `¿Eliminar "${accesorio.Titulo}"?`
                                );

                                if (!confirmar) return;

                                try {

                                  const res = await eliminarAccesorio({
                                    variables: {
                                      Id: accesorio.Id,
                                    },

                                    refetchQueries: [
                                      {
                                        query: GET_ACCESORIOS,
                                        variables: {
                                          page: 1,
                                          limit: 100,
                                          titulo: null,
                                        },
                                      },
                                    ],
                                  });

                                  if (res.data?.eliminarAccesorio) {

                                    showToast?.(
                                      "Accesorio eliminado"
                                    );

                                    navigate("/accesorios");

                                  } else {

                                    showToast?.(
                                      "No se pudo eliminar el accesorio"
                                    );

                                  }

                                } catch (err) {

                                  console.error(
                                    "Error eliminando accesorio:",
                                    err
                                  );

                                  showToast?.(
                                    "Error eliminando el accesorio"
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