import { UPLOAD_URL } from "./api";

export async function subirPortada(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });

  if (!res.ok) return null;

  const data = await res.json();
  return data.url || null;
}
