import { useEffect, useState } from "react";

export default function FotosSelector({
  existentes = [],
  onQuitarExistente,
  files = [],
  onFilesChange,
  label = "Fotos del anuncio:",
}) {
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    const next = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setPreviews(next);
    return () => {
      next.forEach(({ url }) => URL.revokeObjectURL(url));
    };
  }, [files]);

  return (
    <div className="detalle-portada insertar-portada" style={{ flex: 1 }}>
      <label>{label}</label>

      {(existentes.length > 0 || files.length > 0) && (
        <div className="fotos-preview-grid">
          {existentes.map((url) => (
            <div key={url} className="fotos-preview-item">
              <img src={url} alt="Foto del anuncio" />
              {onQuitarExistente && (
                <button
                  type="button"
                  className="fotos-preview-remove"
                  onClick={() => onQuitarExistente(url)}
                  aria-label="Quitar foto"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {previews.map(({ file, url }, i) => (
            <div key={`${file.name}-${i}`} className="fotos-preview-item">
              <img src={url} alt={file.name} />
              <button
                type="button"
                className="fotos-preview-remove"
                onClick={() =>
                  onFilesChange(files.filter((_, idx) => idx !== i))
                }
                aria-label="Quitar foto nueva"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          const nuevos = Array.from(e.target.files || []);
          if (nuevos.length) onFilesChange([...files, ...nuevos]);
          e.target.value = "";
        }}
        style={{
          backgroundColor: "#fff",
          border: "1px solid var(--color-border)",
          padding: 8,
          borderRadius: 6,
          width: "100%",
        }}
      />
    </div>
  );
}
