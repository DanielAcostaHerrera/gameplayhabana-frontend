import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Mutation, Query } from "react-apollo";
import { GET_JUEGO } from "../graphql";
import { ACTUALIZAR_JUEGO } from "../mutations";
import { useAuth } from "../AuthContext";
import { subirPortada } from "../portada";

export default function EditarJuego({ showToast }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const auth = useAuth();
  const fileInputRef = useRef(null);

  const [Nombre, setNombre] = useState("");
  const [AnnoAct, setAnnoAct] = useState("");
  const [Sinopsis, setSinopsis] = useState("");
  const [portadaActual, setPortadaActual] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [listo, setListo] = useState(false);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!auth.isLogged) navigate("/ps5", { replace: true });
  }, [auth.isLogged, navigate]);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(portadaActual || "");
  }, [file, portadaActual]);

  const cargar = (juego) => {
    setNombre(juego.Nombre || "");
    setAnnoAct(juego.AnnoAct ? String(juego.AnnoAct) : "");
    setSinopsis(juego.Sinopsis || "");
    setPortadaActual(juego.Portada || "");
    setFile(null);
    setListo(true);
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
    return {
      Id: Number(id),
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim() ? Number(AnnoAct) : null,
      Sinopsis: Sinopsis.trim(),
      Portada: portada || "",
    };
  };

  if (!auth.isLogged) return null;

  return (
    <Query query={GET_JUEGO} variables={{ Id: Number(id) }}>
      {({ loading, error, data }) => {
        if (loading) return <p className="catalogo-status">Cargando juego…</p>;
        if (error)
          return (
            <p className="catalogo-status catalogo-status--error">
              Error cargando el juego
            </p>
          );

        const juego = data?.juegoPS5;
        if (!juego)
          return <p className="catalogo-status">No se encontró el juego.</p>;

        if (!listo) {
          queueMicrotask(() => cargar(juego));
        }

        return (
          <div className="ver-wrapper">
            <h2 className="detalle-titulo">Editar juego</h2>

            <div className="detalle-layout">
              {/* Columna de portada: imagen + botón debajo */}
              <div className="detalle-portada-columna">
                <div className="detalle-portada">
                  {preview ? (
                    <img src={preview} alt="Portada" />
                  ) : (
                    <div className="juego-sin-portada portada-vacia">
                      Sin portada
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="btn-editar-portada"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Editar portada
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>

              {/* Info a la derecha */}
              <div className="detalle-info">
                <label>Nombre *</label>
                <input
                  className="input-claro"
                  value={Nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />

                <label>Año</label>
                <input
                  className="input-claro"
                  inputMode="numeric"
                  value={AnnoAct}
                  onChange={(e) =>
                    setAnnoAct(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                />
              </div>
            </div>

            {/* Sinopsis debajo a todo lo ancho, sin tarjeta blanca */}
            <div className="sinopsis-editor">
              <h3>Sinopsis</h3>
              <textarea
                className="input-claro"
                rows={8}
                value={Sinopsis}
                onChange={(e) => setSinopsis(e.target.value)}
              />
            </div>

            <Mutation mutation={ACTUALIZAR_JUEGO}>
              {(actualizarJuego) => (
                <button
                  type="button"
                  className="btn-guardar"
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

                      const payload = { ...previo, Portada: portada || "" };

                      const res = await actualizarJuego({
                        variables: { data: payload },
                        refetchQueries: [
                          { query: GET_JUEGO, variables: { Id: payload.Id } },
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
                  {guardando ? "Guardando…" : "Guardar cambios"}
                </button>
              )}
            </Mutation>
          </div>
        );
      }}
    </Query>
  );
}
