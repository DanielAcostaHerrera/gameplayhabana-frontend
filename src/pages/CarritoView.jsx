import { useState } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import {
  FaShoppingCart,
  FaTrash,
  FaArrowLeft,
  FaFileDownload,
  FaWhatsapp,
  FaGamepad,
  FaCheckCircle,
  FaPlaystation,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const WHATSAPP = "5353158417";
const ITEMS_POR_PAGINA = 20;

export default function CarritoView({ showToast }) {
  const {
    cartItems,
    removeFromCart,
    clearCart,
  } = useCart();

  const [page, setPage] = useState(1);

  // ==========================================
  // DATOS DEL CARRITO
  // ==========================================

  const cartCount = cartItems.length;
  const cartVacio = cartCount === 0;

  const totalPages = Math.ceil(
    cartCount / ITEMS_POR_PAGINA
  );

  // La página siempre se mantiene dentro
  // de los límites válidos sin usar useEffect.

  const paginaActual = Math.max(
    1,
    Math.min(page, totalPages || 1)
  );

  const startIndex =
    (paginaActual - 1) * ITEMS_POR_PAGINA;

  const itemsPagina = cartItems.slice(
    startIndex,
    startIndex + ITEMS_POR_PAGINA
  );

  // ==========================================
  // GENERAR CONTENIDO DEL PEDIDO
  // ==========================================

  const generarContenido = () => {
    let contenido = "";

    contenido += "GAMEPLAY HABANA\n";
    contenido += "PEDIDO DE JUEGOS\n";
    contenido += "==============================\n\n";

    contenido += "PLAYSTATION 5\n\n";

    cartItems.forEach((juego, index) => {
      contenido += `${index + 1}. ${juego.nombre}\n`;
    });

    contenido += "\n==============================\n";
    contenido += `Total de juegos: ${cartItems.length}\n`;

    return contenido;
  };

  // ==========================================
  // EXPORTAR PEDIDO TXT
  // ==========================================

  const exportTxt = () => {
    if (cartVacio) return;

    const contenido = generarContenido();

    const blob = new Blob([contenido], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download = "pedido-gameplay-habana.txt";

    document.body.appendChild(enlace);

    enlace.click();

    enlace.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    showToast?.("Pedido exportado correctamente");
  };

  // ==========================================
  // ENVIAR POR WHATSAPP
  // ==========================================

  const enviarWhatsApp = () => {
    if (cartVacio) return;

    const contenido = generarContenido();

    const mensaje =
      "Hola, quisiera realizar el siguiente pedido:\n\n" +
      contenido;

    const url =
      `https://wa.me/${WHATSAPP}?text=` +
      encodeURIComponent(mensaje);

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================================
  // ELIMINAR JUEGO
  // ==========================================

  const eliminarItem = (juego) => {
    removeFromCart(juego.id);

    showToast?.("Juego eliminado del carrito");
  };

  // ==========================================
  // VACIAR CARRITO
  // ==========================================

  const vaciarCarrito = () => {
    if (cartVacio) return;

    const confirmar = window.confirm(
      "¿Seguro que deseas vaciar todo el carrito?"
    );

    if (!confirmar) return;

    clearCart();

    setPage(1);

    showToast?.("Carrito vaciado");
  };

  // ==========================================
  // PAGINACIÓN
  // ==========================================

  const paginaAnterior = () => {
    setPage(
      Math.max(1, paginaActual - 1)
    );
  };

  const paginaSiguiente = () => {
    setPage(
      Math.min(totalPages, paginaActual + 1)
    );
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="detalle-neon-page carrito-neon-page">

      {/* FONDO NEÓN */}

      <div
        className="detalle-neon-fondo"
        aria-hidden="true"
      >
        <img
          src="/tienda-fondo.png"
          alt=""
        />
      </div>

      <div className="carrito-neon-container">

        {/* ======================================
            ENCABEZADO
        ====================================== */}

        <div className="carrito-neon-header">

          <div className="detalle-neon-plataforma">
            <FaPlaystation />
            <span>GAMEPLAY HABANA</span>
          </div>

          <h1 className="detalle-neon-titulo carrito-neon-titulo">
            <FaShoppingCart />
            Mi Carrito
          </h1>

          <p className="carrito-neon-subtitulo">
            Revisa los juegos seleccionados antes
            de enviar tu pedido.
          </p>

        </div>

        {/* ======================================
            RESUMEN
        ====================================== */}

        <div className="carrito-neon-resumen">

          <div className="carrito-neon-resumen-info">

            <span className="carrito-neon-resumen-label">
              Juegos seleccionados
            </span>

            <strong className="carrito-neon-resumen-numero">
              {cartCount}
            </strong>

          </div>

          <div className="carrito-neon-resumen-icono">
            <FaGamepad />
          </div>

        </div>

        {/* ======================================
            BOTONES PRINCIPALES
        ====================================== */}

        <div className="carrito-neon-acciones">

          <button
            type="button"
            className="detalle-neon-btn detalle-neon-btn-verde"
            onClick={enviarWhatsApp}
            disabled={cartVacio}
          >
            <FaWhatsapp />
            Enviar por WhatsApp
          </button>

          <button
            type="button"
            className="detalle-neon-btn detalle-neon-btn-azul"
            onClick={exportTxt}
            disabled={cartVacio}
          >
            <FaFileDownload />
            Exportar pedido
          </button>

          <button
            type="button"
            className="detalle-neon-btn detalle-neon-btn-rojo"
            onClick={vaciarCarrito}
            disabled={cartVacio}
          >
            <FaTrash />
            Vaciar carrito
          </button>

        </div>

        {/* ======================================
            CARRITO VACÍO
        ====================================== */}

        {cartVacio ? (

          <div className="carrito-neon-vacio">

            <FaShoppingCart
              className="carrito-neon-vacio-icono"
            />

            <h2>Tu carrito está vacío</h2>

            <p>
              Todavía no has añadido ningún juego.
            </p>

            <Link
              to="/ps5"
              className="detalle-neon-btn detalle-neon-btn-verde"
            >
              <FaGamepad />
              Explorar catálogo
            </Link>

          </div>

        ) : (

          <>

            {/* ======================================
                LISTADO DE JUEGOS
            ====================================== */}

            <div className="carrito-neon-seccion">

              <div className="carrito-neon-seccion-header">

                <h2>
                  <FaPlaystation />
                  Juegos de PlayStation 5
                </h2>

                <span className="carrito-neon-contador">
                  {cartCount} juegos
                </span>

              </div>

              <div className="carrito-neon-lista">

                {itemsPagina.map((juego) => (

                  <div
                    key={`ps5-${juego.id}`}
                    className="carrito-neon-item"
                  >

                    {/* PORTADA */}

                    <Link
                      to={`/ps5/${juego.id}`}
                      className="carrito-neon-portada"
                    >

                      {juego.portada ? (

                        <img
                          src={juego.portada}
                          alt={juego.nombre}
                          loading="lazy"
                        />

                      ) : (

                        <div className="carrito-neon-sin-portada">
                          <FaGamepad />
                        </div>

                      )}

                    </Link>

                    {/* INFORMACIÓN */}

                    <div className="carrito-neon-item-info">

                      <Link
                        to={`/ps5/${juego.id}`}
                        className="carrito-neon-item-nombre"
                      >
                        {juego.nombre}
                      </Link>

                      <div className="carrito-neon-item-plataforma">
                        <FaPlaystation />
                        PlayStation 5
                      </div>

                      {juego.anno && (
                        <span className="carrito-neon-item-anno">
                          Lanzamiento: {juego.anno}
                        </span>
                      )}

                      <span className="carrito-neon-item-estado">
                        <FaCheckCircle />
                        Añadido al pedido
                      </span>

                    </div>

                    {/* BOTÓN ELIMINAR */}

                    <button
                      type="button"
                      className="carrito-neon-eliminar"
                      onClick={() => eliminarItem(juego)}
                      title="Eliminar del carrito"
                      aria-label={`Eliminar ${juego.nombre}`}
                    >
                      <FaTrash />
                    </button>

                  </div>

                ))}

              </div>

            </div>

            {/* ======================================
                PAGINACIÓN
            ====================================== */}

            {totalPages > 1 && (

              <div className="carrito-neon-paginacion">

                <button
                  type="button"
                  disabled={paginaActual === 1}
                  onClick={paginaAnterior}
                >
                  <FaChevronLeft />
                  Anterior
                </button>

                <span>
                  Página {paginaActual} de {totalPages}
                </span>

                <button
                  type="button"
                  disabled={paginaActual >= totalPages}
                  onClick={paginaSiguiente}
                >
                  Siguiente
                  <FaChevronRight />
                </button>

              </div>

            )}

          </>

        )}

        {/* ======================================
            VOLVER AL CATÁLOGO
        ====================================== */}

        <div className="detalle-neon-volver carrito-neon-volver">

          <Link
            to="/ps5"
            className="detalle-neon-btn-volver"
          >
            <FaArrowLeft />
            Volver al catálogo
          </Link>

        </div>

      </div>

    </div>
  );
}