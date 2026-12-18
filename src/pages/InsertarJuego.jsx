import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mutation } from "react-apollo";
import { CREAR_JUEGO } from "../mutations";
import { GET_JUEGOS } from "../graphql";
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

export default function InsertarJuego({ showToast }) {
  const navigate = useNavigate();
  const auth = useAuth();
  const fileInputRef = useRef(null);

  const [Nombre, setNombre] = useState("");
  const [AnnoAct, setAnnoAct] = useState("");
  const [Sinopsis, setSinopsis] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [guardando, setGuardando] = useState(false);

  // ==========================================
  // VERIFICAR AUTENTICACIÓN
  // ==========================================

  useEffect(() => {
    if (!auth.isLogged) {
      navigate("/ps5", { replace: true });
    }
  }, [auth.isLogged, navigate]);

  // ==========================================
  // PREVISUALIZACIÓN DE PORTADA
  // ==========================================

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);

      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }

    setPreview("");
  }, [file]);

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
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim()
        ? Number(AnnoAct)
        : null,
      Sinopsis: Sinopsis.trim() || null,
      Portada: portada || null,
    };
  };

  // ==========================================
  // PROTEGER PÁGINA
  // ==========================================

  if (!auth.isLogged) return null;

  // ==========================================
  // RENDERIZADO
  // ==========================================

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

            {/* BOTÓN SELECCIONAR PORTADA */}

            <button
              type="button"
              className="detalle-neon-btn detalle-neon-btn-azul editar-neon-btn-portada"
              onClick={() => fileInputRef.current?.click()}
              disabled={guardando}
            >
              <FaImage />
              Seleccionar portada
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
              Añadir juego de PS5
            </h1>

            {/* ======================================
                CAMPOS EDITABLES
            ====================================== */}

            <div className="detalle-neon-datos editar-neon-datos">

              {/* NOMBRE */}

              <div className="editar-neon-campo">

                <label
                  htmlFor="insertar-nombre"
                  className="editar-neon-label"
                >
                  <FaPen />
                  Nombre del juego *
                </label>

                <input
                  id="insertar-nombre"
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
                  htmlFor="insertar-anno"
                  className="editar-neon-label"
                >
                  <FaCalendarAlt />
                  Año de lanzamiento
                </label>

                <input
                  id="insertar-anno"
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

              <Mutation mutation={CREAR_JUEGO}>
                {(crearJuego) => (

                  <button
                    type="button"
                    className="detalle-neon-btn detalle-neon-btn-verde"
                    disabled={guardando}
                    onClick={async () => {

                      // PORTADA OBLIGATORIA

                      if (!file) {
                        showToast("Selecciona una portada");
                        return;
                      }

                      // VALIDAR CAMPOS

                      const previo = construirPayload("pendiente");

                      if (!previo) return;

                      setGuardando(true);

                      try {

                        // SUBIR PORTADA

                        const url = await subirPortada(file);

                        if (!url) {
                          showToast("No se pudo subir la portada");
                          return;
                        }

                        // CONSTRUIR PAYLOAD FINAL

                        const payload = {
                          ...previo,
                          Portada: url,
                        };

                        // CREAR JUEGO

                        const res = await crearJuego({
                          variables: {
                            data: payload,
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

                        if (!res.data?.crearJuegoPS5) {
                          showToast("No se pudo añadir el juego");
                          return;
                        }

                        showToast("Juego añadido");

                        navigate(
                          `/ps5/${res.data.crearJuegoPS5.Id}`
                        );

                      } catch (err) {

                        console.error(err);

                        showToast("Error añadiendo el juego");

                      } finally {

                        setGuardando(false);

                      }

                    }}
                  >
                    <FaSave />

                    {guardando
                      ? "Guardando..."
                      : "Añadir juego"}

                  </button>

                )}
              </Mutation>

            </div>

            {/* ======================================
                VOLVER
            ====================================== */}

            <div className="detalle-neon-volver">

              <Link
                to="/ps5"
                className="detalle-neon-btn-volver"
              >
                <FaArrowLeft />
                Cancelar y volver
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
