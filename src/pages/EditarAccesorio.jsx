import { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Mutation, Query } from "react-apollo";

import { GET_ACCESORIO } from "../graphql";
import { ACTUALIZAR_ACCESORIO } from "../mutations";

import { useAuth } from "../AuthContext";
import { subirPortada } from "../portada";

import {
  FaShoppingBag,
  FaDollarSign,
  FaPen,
  FaSave,
  FaArrowLeft,
  FaImage,
} from "react-icons/fa";

// ==========================================
// FORMULARIO DE EDICIÓN
// ==========================================

function FormularioEditarAccesorios({ accesorio, showToast }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // ==========================================
  // ESTADOS
  // ==========================================

  const [Titulo, setTitulo] = useState(accesorio.Titulo || "");
  const [Precio, setPrecio] = useState(accesorio.Precio || "");
  const [Detalles, setDetalles] = useState(accesorio.Detalles || "");

  const [fotoActual] = useState(accesorio.Foto || "");

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(accesorio.Foto || "");

  const [guardando, setGuardando] = useState(false);

  // ==========================================
  // PREVISUALIZACIÓN DE FOTO
  // ==========================================

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);

      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }

    setPreview(fotoActual || "");
  }, [file, fotoActual]);

  // ==========================================
  // VALIDAR DATOS
  // ==========================================

  const construirPayload = (foto) => {
    if (!Titulo.trim()) {
      alert("El título es obligatorio");
      return null;
    }

    if (!Precio.trim()) {
      alert("El precio es obligatorio");
      return null;
    }

    return {
      Id: Number(accesorio.Id),
      Titulo: Titulo.trim(),
      Precio: Precio.trim(),
      Detalles: Detalles.trim(),
      Foto: foto || "",
    };
  };

  // ==========================================
  // RENDERIZADO
  // ==========================================

  return (
    <div className="detalle-neon">
      <div className="detalle-neon-layout">

        {/* ======================================
            COLUMNA IZQUIERDA: FOTO
        ====================================== */}

        <div className="detalle-neon-col-izq">

          <div className="detalle-neon-portada">
            {preview ? (
              <img
                src={preview}
                alt={Titulo || "Foto del accesorio"}
              />
            ) : (
              <div className="detalle-neon-sin-portada">
                Sin foto
              </div>
            )}
          </div>

          {/* BOTÓN CAMBIAR FOTO */}

          <button
            type="button"
            className="detalle-neon-btn detalle-neon-btn-azul editar-neon-btn-portada"
            onClick={() => fileInputRef.current?.click()}
            disabled={guardando}
          >
            <FaImage />
            Cambiar foto
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            disabled={guardando}
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
            }}
          />

        </div>

        {/* ======================================
            COLUMNA DERECHA: INFORMACIÓN
        ====================================== */}

        <div className="detalle-neon-col-der">

          {/* CATEGORÍA */}

          <div className="detalle-neon-plataforma">
            <FaShoppingBag />
            <span>ACCESORIOS</span>
          </div>

          {/* TÍTULO */}

          <h1 className="detalle-neon-titulo">
            Editar accesorio
          </h1>

          {/* ======================================
              CAMPOS EDITABLES
          ====================================== */}

          <div className="detalle-neon-datos editar-neon-datos">

            {/* TÍTULO */}

            <div className="editar-neon-campo">

              <label
                htmlFor="editar-titulo"
                className="editar-neon-label"
              >
                <FaPen />
                Nombre del accesorio *
              </label>

              <input
                id="editar-titulo"
                type="text"
                className="editar-neon-input"
                value={Titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ejemplo: Mando DualSense PS5"
                disabled={guardando}
              />

            </div>

            {/* PRECIO */}

            <div className="editar-neon-campo">

              <label
                htmlFor="editar-precio"
                className="editar-neon-label"
              >
                <FaDollarSign />
                Precio *
              </label>

              <input
                id="editar-precio"
                type="text"
                className="editar-neon-input"
                value={Precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="Ejemplo: 150 USD"
                disabled={guardando}
              />

            </div>

          </div>

          {/* ======================================
              DETALLES
          ====================================== */}

          <div className="detalle-neon-descripcion editar-neon-descripcion">

            <h2 className="detalle-neon-descripcion-titulo">
              Detalles del accesorio
            </h2>

            <textarea
              className="editar-neon-textarea"
              rows={8}
              value={Detalles}
              onChange={(e) => setDetalles(e.target.value)}
              placeholder="Describe las características, estado y demás información del accesorio..."
              disabled={guardando}
            />

          </div>

          {/* ======================================
              BOTÓN GUARDAR
          ====================================== */}

          <div className="detalle-neon-acciones">

            <Mutation mutation={ACTUALIZAR_ACCESORIO}>
              {(actualizarAccesorio) => (

                <button
                  type="button"
                  className="detalle-neon-btn detalle-neon-btn-verde"
                  disabled={guardando}
                  onClick={async () => {
                    const previo = construirPayload(fotoActual);

                    if (!previo) return;

                    setGuardando(true);

                    try {
                      let foto = fotoActual;

                      // SUBIR FOTO SI CAMBIÓ

                      if (file) {
                        const url = await subirPortada(file);

                        if (!url) {
                          showToast?.("No se pudo subir la foto");
                          return;
                        }

                        foto = url;
                      }

                      // CONSTRUIR PAYLOAD FINAL

                      const payload = {
                        ...previo,
                        Foto: foto || "",
                      };

                      // ACTUALIZAR ACCESORIO

                      const res = await actualizarAccesorio({
                        variables: {
                          data: payload,
                        },

                        refetchQueries: [
                          {
                            query: GET_ACCESORIO,
                            variables: {
                              Id: payload.Id,
                            },
                          },
                        ],
                      });

                      if (!res.data?.actualizarAccesorio) {
                        showToast?.(
                          "No se pudo actualizar el accesorio"
                        );
                        return;
                      }

                      showToast?.("Accesorio actualizado");

                      navigate(`/accesorios/${payload.Id}`);

                    } catch (err) {
                      console.error(err);
                      showToast?.("Error actualizando el accesorio");
                    } finally {
                      setGuardando(false);
                    }
                  }}
                >
                  <FaSave />
                  {guardando ? "Guardando..." : "Guardar cambios"}
                </button>

              )}
            </Mutation>

          </div>

          {/* ======================================
              CANCELAR Y VOLVER
          ====================================== */}

          <div className="detalle-neon-volver">

            <Link
              to={`/accesorios/${accesorio.Id}`}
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

export default function EditarAccesorio({ showToast }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const auth = useAuth();

  // ==========================================
  // VERIFICAR AUTENTICACIÓN
  // ==========================================

  useEffect(() => {
    if (!auth.isLogged) {
      navigate("/accesorios", { replace: true });
    }
  }, [auth.isLogged, navigate]);

  if (!auth.isLogged) return null;

  return (
    <div className="detalle-neon-page">

      {/* FONDO NEÓN */}

      <div
        className="detalle-neon-fondo"
        aria-hidden="true"
      >
        <img src="/accesorios-fondo.png" alt="" />
      </div>

      {/* CONSULTA DEL ACCESORIO */}

      <Query
        query={GET_ACCESORIO}
        variables={{ Id: Number(id) }}
        fetchPolicy="network-only"
      >
        {({ loading, error, data }) => {

          if (loading) {
            return (
              <p className="detalle-neon-estado">
                Cargando accesorio...
              </p>
            );
          }

          if (error) {
            return (
              <p className="detalle-neon-estado detalle-neon-estado-error">
                Error cargando el accesorio: {error.message}
              </p>
            );
          }

          const accesorio = data?.accesorio;

          if (!accesorio) {
            return (
              <p className="detalle-neon-estado">
                No se encontró el accesorio.
              </p>
            );
          }

          return (
            <FormularioEditarAccesorios
              key={accesorio.Id}
              accesorio={accesorio}
              showToast={showToast}
            />
          );

        }}
      </Query>

    </div>
  );
}