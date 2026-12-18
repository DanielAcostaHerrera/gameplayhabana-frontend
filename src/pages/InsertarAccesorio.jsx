import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mutation } from "react-apollo";

import { CREAR_ACCESORIO } from "../mutations";
import { GET_ACCESORIOS } from "../graphql";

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
// COMPONENTE PRINCIPAL
// ==========================================

export default function InsertarAccesorio({ showToast }) {
  const navigate = useNavigate();
  const auth = useAuth();
  const fileInputRef = useRef(null);

  // ==========================================
  // ESTADOS
  // ==========================================

  const [Titulo, setTitulo] = useState("");
  const [Precio, setPrecio] = useState("");
  const [Detalles, setDetalles] = useState("");

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [guardando, setGuardando] = useState(false);

  // ==========================================
  // VERIFICAR AUTENTICACIÓN
  // ==========================================

  useEffect(() => {
    if (!auth.isLogged) {
      navigate("/accesorios", { replace: true });
    }
  }, [auth.isLogged, navigate]);

  // ==========================================
  // PREVISUALIZACIÓN DE FOTO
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

  const construirPayload = (foto) => {
    // TÍTULO OBLIGATORIO

    if (!Titulo.trim()) {
      alert("El título es obligatorio");
      return null;
    }

    // PRECIO OBLIGATORIO

    if (!Precio.trim()) {
      alert("El precio es obligatorio");
      return null;
    }

    return {
      Titulo: Titulo.trim(),
      Precio: Precio.trim(),
      Detalles: Detalles.trim() || null,
      Foto: foto || null,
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

      {/* FONDO NEÓN */}

      <div
        className="detalle-neon-fondo"
        aria-hidden="true"
      >
        <img
          src="/accesorios-fondo.png"
          alt=""
        />
      </div>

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

            {/* ==================================
                BOTÓN SELECCIONAR FOTO
            ================================== */}

            <button
              type="button"
              className="detalle-neon-btn detalle-neon-btn-azul editar-neon-btn-portada"
              onClick={() => fileInputRef.current?.click()}
              disabled={guardando}
            >
              <FaImage />
              Seleccionar foto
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
              Añadir accesorio
            </h1>

            {/* ======================================
                CAMPOS EDITABLES
            ====================================== */}

            <div className="detalle-neon-datos editar-neon-datos">

              {/* TÍTULO */}

              <div className="editar-neon-campo">

                <label
                  htmlFor="insertar-titulo"
                  className="editar-neon-label"
                >
                  <FaPen />
                  Nombre del accesorio *
                </label>

                <input
                  id="insertar-titulo"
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
                  htmlFor="insertar-precio"
                  className="editar-neon-label"
                >
                  <FaDollarSign />
                  Precio *
                </label>

                <input
                  id="insertar-precio"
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
                BOTONES
            ====================================== */}

            <div className="detalle-neon-acciones">

              <Mutation mutation={CREAR_ACCESORIO}>
                {(crearAccesorio) => (

                  <button
                    type="button"
                    className="detalle-neon-btn detalle-neon-btn-verde"
                    disabled={guardando}
                    onClick={async () => {

                      // FOTO OBLIGATORIA

                      if (!file) {
                        showToast?.("Selecciona una foto");
                        return;
                      }

                      // VALIDAR CAMPOS

                      const previo = construirPayload("pendiente");

                      if (!previo) return;

                      setGuardando(true);

                      try {

                        // SUBIR FOTO

                        const url = await subirPortada(file);

                        if (!url) {
                          showToast?.(
                            "No se pudo subir la foto"
                          );
                          return;
                        }

                        // CONSTRUIR PAYLOAD FINAL

                        const payload = {
                          ...previo,
                          Foto: url,
                        };

                        // CREAR ACCESORIO

                        const res = await crearAccesorio({
                          variables: {
                            data: payload,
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

                        if (!res.data?.crearAccesorio) {
                          showToast?.(
                            "No se pudo añadir el accesorio"
                          );
                          return;
                        }

                        showToast?.(
                          "Accesorio añadido correctamente"
                        );

                        navigate(
                          `/accesorios/${res.data.crearAccesorio.Id}`
                        );

                      } catch (err) {

                        console.error(
                          "Error creando accesorio:",
                          err
                        );

                        showToast?.(
                          "Error añadiendo el accesorio"
                        );

                      } finally {

                        setGuardando(false);

                      }

                    }}
                  >
                    <FaSave />

                    {guardando
                      ? "Guardando..."
                      : "Añadir accesorio"}

                  </button>

                )}
              </Mutation>

            </div>

            {/* ======================================
                VOLVER
            ====================================== */}

            <div className="detalle-neon-volver">

              <Link
                to="/accesorios"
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