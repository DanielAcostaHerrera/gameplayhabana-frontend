import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mutation } from "react-apollo";
import { CREAR_JUEGO_PC } from "../mutations";
import { GET_CATALOGO_PC } from "../graphql";
import { subirPortada } from "../portada";

import {
  FaDesktop,
  FaCalendarAlt,
  FaPen,
  FaSave,
  FaArrowLeft,
  FaImage,
  FaHdd,
} from "react-icons/fa";

// ==========================================
// NORMALIZAR TEXTO
// ==========================================

const normalizarTexto = (txt) =>
  txt ? txt.replace(/\\n/g, "\n") : "";

export default function InsertarJuegoPC({ showToast }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [Nombre, setNombre] = useState("");
  const [AnnoAct, setAnnoAct] = useState("");
  const [Sinopsis, setSinopsis] = useState("");
  const [Requisitos, setRequisitos] = useState("");
  const [Tamano, setTamano] = useState("");

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview("");
  }, [file]);

  // ==========================================
  // PARSEAR TAMAÑO (STRING -> MB)
  // ==========================================

  const parseTamano = (valor) => {
    const match = valor
      .trim()
      .match(/^(\d+(?:[.,]\d+)?)\s*(MB|Mb|mb|GB|Gb|gb)?$/);

    if (!match) return null;

    const num = Number(match[1].replace(",", "."));
    const unit = match[2]?.toLowerCase();

    if (!unit || unit === "mb") return num;
    if (unit === "gb") return num * 1024;
    return null;
  };

  const construirPayload = (portada) => {
    if (!Nombre.trim()) {
      alert("El nombre es obligatorio");
      return null;
    }

    if (AnnoAct.trim() !== "" && !/^\d{4}$/.test(AnnoAct.trim())) {
      alert("El año debe tener 4 dígitos");
      return null;
    }

    let tamanoMB = null;

    if (Tamano.trim().toLowerCase() === "variable") {
      if (!Nombre.includes("[online]")) {
        alert("Solo se puede declarar tamaño variable en juegos online");
        return null;
      }
      tamanoMB = 0; // o null, según cómo lo guarde el backend para "Variable"
    } else if (Tamano.trim() !== "") {
      const parseado = parseTamano(Tamano);
      if (parseado === null) {
        alert(
          "El tamaño debe ser un valor válido (ej: 500, 500 Mb, 2 Gb, Variable)"
        );
        return null;
      }
      tamanoMB = parseado;
    }

    return {
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim() ? Number(AnnoAct) : null,
      Sinopsis: normalizarTexto(Sinopsis).trim() || null,
      Requisitos: normalizarTexto(Requisitos).trim() || null,
      Tamano: tamanoMB,
      Portada: portada || null,
    };
  };

  return (
    <div className="detalle-neon-page">
      <div className="detalle-neon-fondo" aria-hidden="true">
        <img src="/tienda-fondo.png" alt="" />
      </div>

      <div className="detalle-neon">
        <div className="detalle-neon-layout">
          {/* PORTADA */}
          <div className="detalle-neon-col-izq">
            <div className="detalle-neon-portada">
              {preview ? (
                <img src={preview} alt={Nombre || "Portada del juego"} />
              ) : (
                <div className="detalle-neon-sin-portada">Sin portada</div>
              )}
            </div>

            <button
              type="button"
              className="detalle-neon-btn detalle-neon-btn-azul editar-neon-btn-portada"
              onClick={() => fileInputRef.current?.click()}
              disabled={guardando}
            >
              <FaImage /> Seleccionar portada
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>

          {/* INFORMACIÓN */}
          <div className="detalle-neon-col-der">
            <div className="detalle-neon-plataforma">
              <FaDesktop />
              <span>PC</span>
            </div>

            <h1 className="detalle-neon-titulo">Añadir juego de PC</h1>

            <div className="detalle-neon-datos editar-neon-datos">
              <div className="editar-neon-campo">
                <label className="editar-neon-label">
                  <FaPen /> Nombre del juego *
                </label>
                <input
                  type="text"
                  className="editar-neon-input"
                  value={Nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Nombre del juego"
                  disabled={guardando}
                />
              </div>

              <div className="editar-neon-campo">
                <label className="editar-neon-label">
                  <FaCalendarAlt /> Año de lanzamiento
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  className="editar-neon-input"
                  value={AnnoAct}
                  onChange={(e) =>
                    setAnnoAct(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  placeholder="Ejemplo: 2025"
                  disabled={guardando}
                />
              </div>

              <div className="editar-neon-campo">
                <label className="editar-neon-label">
                  <FaHdd /> Tamaño
                </label>
                <input
                  type="text"
                  className="editar-neon-input"
                  value={Tamano}
                  onChange={(e) => setTamano(e.target.value)}
                  placeholder="Ejemplo: 122.81 Mb o 1.5 Gb"
                  disabled={guardando}
                />
              </div>
            </div>

            <div className="detalle-neon-descripcion editar-neon-descripcion">
              <h2 className="detalle-neon-descripcion-titulo">Descripción</h2>
              <textarea
                className="editar-neon-textarea"
                rows={8}
                value={Sinopsis}
                onChange={(e) => setSinopsis(e.target.value)}
                placeholder="Escribe la descripción del juego..."
                disabled={guardando}
              />
            </div>

            <div className="detalle-neon-descripcion editar-neon-descripcion">
              <h2 className="detalle-neon-descripcion-titulo">Requisitos</h2>
              <textarea
                className="editar-neon-textarea"
                rows={8}
                value={Requisitos}
                onChange={(e) => setRequisitos(e.target.value)}
                placeholder="Requisitos del juego..."
                disabled={guardando}
              />
            </div>

            <div className="detalle-neon-acciones">
              <Mutation mutation={CREAR_JUEGO_PC}>
                {(crearJuego) => (
                  <button
                    type="button"
                    className="detalle-neon-btn detalle-neon-btn-verde"
                    disabled={guardando}
                    onClick={async () => {
                      if (!file) {
                        showToast("Selecciona una portada");
                        return;
                      }

                      const previo = construirPayload("pendiente");
                      if (!previo) return;

                      setGuardando(true);
                      try {
                        const url = await subirPortada(file);
                        const payload = { ...previo, Portada: url };

                        const res = await crearJuego({
                          variables: { data: payload },
                          refetchQueries: [
                            {
                              query: GET_CATALOGO_PC,
                              variables: { page: 1, limit: 100 },
                            },
                          ],
                        });

                        if (!res.data?.crearJuegoPC) {
                          showToast("No se pudo añadir el juego");
                          return;
                        }

                        showToast("Juego añadido");
                        navigate(`/pc/${res.data.crearJuegoPC.Id}`);
                      } catch (err) {
                        console.error(err);
                        showToast("Error añadiendo el juego");
                      } finally {
                        setGuardando(false);
                      }
                    }}
                  >
                    <FaSave /> {guardando ? "Guardando..." : "Añadir juego"}
                  </button>
                )}
              </Mutation>
            </div>

            <div className="detalle-neon-volver">
              <Link to="/pc" className="detalle-neon-btn-volver">
                <FaArrowLeft /> Cancelar y volver
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}