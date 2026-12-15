import { useEffect, useState } from "react";

export default function PortadaSelector({
  existente,
  onQuitarExistente,
  file,
  onFileChange,
}) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const src = preview || existente;

  return (
    <div className="detalle-portada insertar-portada">
      <label>Portada</label>

      {src ? (
        <div className="portada-editor">
          <img src={src} alt="Portada del juego" />
          <button
            type="button"
            className="fotos-preview-remove"
            onClick={() => {
              if (file) onFileChange(null);
              else if (onQuitarExistente) onQuitarExistente();
            }}
            aria-label="Quitar portada"
          >
            ×
          </button>
        </div>
      ) : (
        <div className="juego-sin-portada portada-vacia">Sin portada</div>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const elegido = e.target.files?.[0] || null;
          if (elegido) onFileChange(elegido);
          e.target.value = "";
        }}
      />
    </div>
  );
}
