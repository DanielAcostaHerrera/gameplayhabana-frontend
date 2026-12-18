import { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Mutation, Query } from "react-apollo";
import { GET_JUEGO } from "../graphql";
import { ACTUALIZAR_JUEGO } from "../mutations";
import { useAuth } from "../AuthContext";
import { subirPortada } from "../portada";

import {
  FaPlaystation,
  FaCalendarAlt,
  FaPen,
  FaSave,
  FaArrowLeft,
  FaImage,
} from "react-icons/fa";

// ==========================================
// FORMULARIO DE EDICIÓN
// ==========================================

function FormularioEditarJuego({ juego, showToast }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [Nombre, setNombre] = useState(juego.Nombre || "");

  const [AnnoAct, setAnnoAct] = useState(
    juego.AnnoAct ? String(juego.AnnoAct) : ""
  );

  const [Sinopsis, setSinopsis] = useState(juego.Sinopsis || "");

  const [portadaActual] = useState(juego.Portada || "");

  const [file, setFile] = useState(null);

  const [preview, setPreview] = useState(juego.Portada || "");

  const [guardando, setGuardando] = useState(false);

  // ==========================================
  // PREVISUALIZACIÓN DE PORTADA
  // ==========================================

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);

      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }

    setPreview(portadaActual || "");
  }, [file, portadaActual]);

  // ==========================================
  // VALIDAR DATOS
  // ==========================================

  const construirPayload = (portada) => {
    if (!Nombre.trim()) {
      alert("El nombre es obligatorio");
      return null;
    }

    if (
      AnnoAct.trim() !== "" &&
      !/^\d{4}$/.test(AnnoAct.trim())
    ) {
      alert("El año debe tener 4 dígitos");
      return null;
    }

    return {
      Id: Number(juego.Id),
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim()
        ? Number(AnnoAct)
        : null,
      Sinopsis: Sinopsis.trim(),
      Portada: portada || "",
    };
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="detalle-neon">
      <div className="detalle-neon-layout">

        {/* ======================================
            COLUMNA IZQUIERDA: PORTADA
        ====================================== */}

        <div className="detalle-neon-col-izq">

          <div className="detalle-neon-portada">

            {preview ? (
              <img
                src={preview}
                alt={Nombre || "Portada del juego"}
              />
            ) : (
              <div className="detalle-neon-sin-portada">
                Sin portada
              </div>
            )}

          </div>

          {/* BOTÓN EDITAR PORTADA */}

          <button
            type="button"
            className="detalle-neon-btn detalle-neon-btn-azul editar-neon-btn-portada"
            onClick={() => fileInputRef.current?.click()}
            disabled={guardando}
          >
            <FaImage />
            Cambiar portada
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
            }}
          />

        </div>

        {/* ======================================
            COLUMNA DERECHA: INFORMACIÓN
        ====================================== */}

        <div className="detalle-neon-col-der">

          {/* PLATAFORMA */}

          <div className="detalle-neon-plataforma">
            <FaPlaystation />
            <span>PS5</span>
          </div>

          {/* TÍTULO */}

          <h1 className="detalle-neon-titulo">
            Editar juego
          </h1>

          {/* ======================================
              CAMPOS EDITABLES
          ====================================== */}

          <div className="detalle-neon-datos editar-neon-datos">

            {/* NOMBRE */}

            <div className="editar-neon-campo">

              <label
                htmlFor="editar-nombre"
                className="editar-neon-label"
              >
                <FaPen />
                Nombre del juego *
              </label>

              <input
                id="editar-nombre"
                type="text"
                className="editar-neon-input"
                value={Nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre del juego"
                disabled={guardando}
              />

            </div>

            {/* AÑO */}

            <div className="editar-neon-campo">

              <label
                htmlFor="editar-anno"
                className="editar-neon-label"
              >
                <FaCalendarAlt />
                Año de lanzamiento
              </label>

              <input
                id="editar-anno"
                type="text"
                inputMode="numeric"
                className="editar-neon-input"
                value={AnnoAct}
                onChange={(e) =>
                  setAnnoAct(
                    e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 4)
                  )
                }
                placeholder="Ejemplo: 2025"
                disabled={guardando}
              />

            </div>

          </div>

          {/* ======================================
              SINOPSIS
          ====================================== */}

          <div className="detalle-neon-descripcion editar-neon-descripcion">

            <h2 className="detalle-neon-descripcion-titulo">
              Descripción
            </h2>

            <textarea
              className="editar-neon-textarea"
              rows={8}
              value={Sinopsis}
              onChange={(e) => setSinopsis(e.target.value)}
              placeholder="Escribe la descripción del juego..."
              disabled={guardando}
            />

          </div>

          {/* ======================================
              BOTONES DE ACCIÓN
          ====================================== */}

          <div className="detalle-neon-acciones">

            <Mutation mutation={ACTUALIZAR_JUEGO}>
              {(actualizarJuego) => (

                <button
                  type="button"
                  className="detalle-neon-btn detalle-neon-btn-verde"
                  disabled={guardando}
                  onClick={async () => {

                    const previo = construirPayload(portadaActual);

                    if (!previo) return;

                    setGuardando(true);

                    try {

                      let portada = portadaActual;

                      // SUBIR PORTADA SI CAMBIÓ

                      if (file) {

                        const url = await subirPortada(file);

                        if (!url) {
                          showToast("No se pudo subir la portada");
                          return;
                        }

                        portada = url;
                      }

                      // CONSTRUIR PAYLOAD FINAL

                      const payload = {
                        ...previo,
                        Portada: portada || "",
                      };

                      // ACTUALIZAR JUEGO

                      const res = await actualizarJuego({
                        variables: {
                          data: payload,
                        },

                        refetchQueries: [
                          {
                            query: GET_JUEGO,
                            variables: {
                              Id: payload.Id,
                            },
                          },
                        ],
                      });

                      if (!res.data?.actualizarJuegoPS5) {
                        showToast("No se pudo actualizar el juego");
                        return;
                      }

                      showToast("Juego actualizado");

                      navigate(`/ps5/${payload.Id}`);

                    } catch (err) {

                      console.error(err);

                      showToast("Error actualizando el juego");

                    } finally {

                      setGuardando(false);

                    }

                  }}
                >
                  <FaSave />

                  {guardando
                    ? "Guardando..."
                    : "Guardar cambios"}

                </button>

              )}
            </Mutation>

          </div>

          {/* ======================================
              VOLVER
          ====================================== */}

          <div className="detalle-neon-volver">

            <Link
              to={`/ps5/${juego.Id}`}
              className="detalle-neon-btn-volver"
            >
              <FaArrowLeft />
              Cancelar y volver
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function EditarJuego({ showToast }) {

  const navigate = useNavigate();

  const { id } = useParams();

  const auth = useAuth();

  // VERIFICAR AUTENTICACIÓN

  useEffect(() => {

    if (!auth.isLogged) {
      navigate("/ps5", { replace: true });
    }

  }, [auth.isLogged, navigate]);

  if (!auth.isLogged) return null;

  return (

    <div className="detalle-neon-page">

      {/* FONDO IGUAL A JUEGODETALLES */}

      <div
        className="detalle-neon-fondo"
        aria-hidden="true"
      >
        <img
          src="/tienda-fondo.png"
          alt=""
        />
      </div>

      {/* CONSULTA DEL JUEGO */}

      <Query
        query={GET_JUEGO}
        variables={{
          Id: Number(id),
        }}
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

          return (
            <FormularioEditarJuego
              key={juego.Id}
              juego={juego}
              showToast={showToast}
            />
          );

        }}
      </Query>

    </div>

  );
}