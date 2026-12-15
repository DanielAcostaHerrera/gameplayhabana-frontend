import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Mutation } from "react-apollo";
import { CREAR_JUEGO } from "../mutations";
import { GET_JUEGOS } from "../graphql";
import { useAuth } from "../AuthContext";
import { subirPortada } from "../portada";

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

  useEffect(() => {
    if (!auth.isLogged) navigate("/ps5", { replace: true });
  }, [auth.isLogged, navigate]);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview("");
  }, [file]);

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
      Nombre: Nombre.trim(),
      AnnoAct: AnnoAct.trim() ? Number(AnnoAct) : null,
      Sinopsis: Sinopsis.trim() || null,
      Portada: portada || null,
    };
  };

  if (!auth.isLogged) return null;

  return (
    <div className="ver-wrapper">
      <h2 className="detalle-titulo">Añadir juego de PS5</h2>

      <div className="detalle-layout">
        {/* Columna de portada: imagen + botón debajo */}
        <div className="detalle-portada-columna">
          <div className="detalle-portada">
            {preview ? (
              <img src={preview} alt="Portada" />
            ) : (
              <div className="juego-sin-portada portada-vacia">Sin portada</div>
            )}
          </div>

          <button
            type="button"
            className="btn-editar-portada"
            onClick={() => fileInputRef.current?.click()}
          >
            Seleccionar portada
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

      <Mutation mutation={CREAR_JUEGO}>
        {(crearJuego) => (
          <button
            type="button"
            className="btn-guardar"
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
                if (!url) {
                  showToast("No se pudo subir la portada");
                  return;
                }

                const payload = { ...previo, Portada: url };

                const res = await crearJuego({
                  variables: { data: payload },
                  refetchQueries: [
                    {
                      query: GET_JUEGOS,
                      variables: { page: 1, limit: 100, nombre: null },
                    },
                  ],
                });

                if (!res.data?.crearJuegoPS5) {
                  showToast("No se pudo añadir el juego");
                  return;
                }

                showToast("Juego añadido");
                navigate(`/ps5/${res.data.crearJuegoPS5.Id}`);
              } catch (err) {
                console.error(err);
                showToast("Error añadiendo el juego");
              } finally {
                setGuardando(false);
              }
            }}
          >
            {guardando ? "Guardando…" : "Añadir juego"}
          </button>
        )}
      </Mutation>
    </div>
  );
}
