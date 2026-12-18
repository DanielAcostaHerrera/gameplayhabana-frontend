import { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Mutation, Query } from "react-apollo";
import { GET_JUEGO_PC } from "../graphql";
import { ACTUALIZAR_JUEGO_PC } from "../mutations";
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

function FormularioEditarJuegoPC({ juego, showToast }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [Nombre, setNombre] = useState(juego.Nombre || "");
  const [AnnoAct, setAnnoAct] = useState(
    juego.AnnoAct ? String(juego.AnnoAct) : ""
  );
  const [Sinopsis, setSinopsis] = useState(
    normalizarTexto(juego.Sinopsis || "")
  );
  const [Requisitos, setRequisitos] = useState(
    normalizarTexto(juego.Requisitos || "")
  );

  // 👇 Tamaño con formato igual que en detalles
  const [Tamano, setTamano] = useState(
    juego.TamanoFormateado ||
      (juego.Tamano ? `${juego.Tamano} MB` : "")
  );

  const [portadaActual] = useState(juego.Portada || "");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(juego.Portada || "");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(portadaActual || "");
  }, [file, portadaActual]);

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

    let tamanoMB = juego.Tamano ?? null;

    if (Tamano.trim().toLowerCase() === "variable") {
      if (!Nombre.includes("[online]")) {
        alert("Solo se puede declarar tamaño variable en juegos online");
        return null;
      }
      // Se mantiene el tamaño actual
    } else {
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
      Id: Number(juego.Id),
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim() ? Number(AnnoAct) : null,
      Sinopsis: normalizarTexto(Sinopsis).trim(),
      Requisitos: normalizarTexto(Requisitos).trim(),
      Tamano: tamanoMB,
      Portada: portada || "",
    };
  };

  return (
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
            <FaImage /> Cambiar portada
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

          <h1 className="detalle-neon-titulo">Editar juego de PC</h1>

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
              disabled={guardando}
            />
          </div>

          <div className="detalle-neon-acciones">
            <Mutation mutation={ACTUALIZAR_JUEGO_PC}>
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

                      if (file) {
                        const url = await subirPortada(file);
                        if (!url) {
                          showToast("No se pudo subir la portada");
                          return;
                        }
                        portada = url;
                      }

                      const payload = {
                        ...previo,
                        Portada: portada || "",
                      };

                      const res = await actualizarJuego({
                        variables: { data: payload },
                        refetchQueries: [
                          {
                            query: GET_JUEGO_PC,
                            variables: { id: payload.Id },
                          },
                        ],
                      });

                      if (!res.data?.actualizarJuegoPC) {
                        showToast("No se pudo actualizar el juego");
                        return;
                      }

                      showToast("Juego actualizado");
                      navigate(`/pc/${payload.Id}`);
                    } catch (err) {
                      console.error(err);
                      showToast("Error actualizando el juego");
                    } finally {
                      setGuardando(false);
                    }
                  }}
                >
                  <FaSave /> {guardando ? "Guardando..." : "Guardar cambios"}
                </button>
              )}
            </Mutation>
          </div>

          <div className="detalle-neon-volver">
            <Link to={`/pc/${juego.Id}`} className="detalle-neon-btn-volver">
              <FaArrowLeft /> Cancelar y volver
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditarJuegoPC({ showToast }) {
  const { id } = useParams();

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

          return (
            <FormularioEditarJuegoPC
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