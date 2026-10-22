const UPLOAD_URL = "https://anuncios-backend.onrender.com/upload";
const DELETE_IMAGE_URL = "https://anuncios-backend.onrender.com/upload/image";

export function parseFotos(fotos) {
  if (!fotos) return [];
  if (Array.isArray(fotos)) return fotos.filter(Boolean);
  return fotos
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean);
}

export function joinFotos(urls) {
  return parseFotos(urls).join(",");
}

function nombreArchivo(titulo, indice) {
  const base = (titulo || "foto").trim().replace(/\s+/g, "_") || "foto";
  return `${base}_${Date.now()}_${indice}`;
}

export async function subirFoto(file, titulo, indice = 0) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("nombre", nombreArchivo(titulo, indice));

  const res = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formData,
  });

  const data = await res.json();
  return data.url;
}

export async function subirFotos(files, titulo) {
  const urls = [];
  for (let i = 0; i < files.length; i++) {
    const url = await subirFoto(files[i], titulo, i);
    if (!url) return null;
    urls.push(url);
  }
  return urls;
}

export async function borrarFoto(url) {
  const res = await fetch(DELETE_IMAGE_URL, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  return res.ok;
}

export async function borrarFotos(fotos) {
  const urls = parseFotos(fotos);
  for (const url of urls) {
    const ok = await borrarFoto(url);
    if (!ok) return false;
  }
  return true;
}
