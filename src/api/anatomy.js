import { apiFetch } from "./client";

export async function fetchAnatomyGuide() {
  const res = await apiFetch("/api/anatomy/guide");
  if (!res.ok) throw new Error("No se pudo cargar la guía anatómica");
  return res.json();
}

export async function updateAnatomyMuscle(slug, payload) {
  const res = await apiFetch(`/api/admin/anatomy/muscles/${encodeURIComponent(slug)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudo actualizar el grupo muscular");
  return data;
}

export async function createAnatomyExercise(slug, payload) {
  const res = await apiFetch(`/api/admin/anatomy/muscles/${encodeURIComponent(slug)}/exercises`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudo crear el ejercicio");
  return data;
}

export async function updateAnatomyExercise(id, payload) {
  const res = await apiFetch(`/api/admin/anatomy/exercises/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudo actualizar el ejercicio");
  return data;
}

export async function deleteAnatomyExercise(id) {
  const res = await apiFetch(`/api/admin/anatomy/exercises/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || "No se pudo eliminar el ejercicio");
  }
}

export async function uploadAnatomyExerciseVideo(id, file) {
  const form = new FormData();
  form.append("video", file);
  const res = await apiFetch(`/api/admin/anatomy/exercises/${id}/video`, {
    method: "POST",
    body: form,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudo subir el video");
  return data;
}

export async function deleteAnatomyExerciseVideo(id) {
  const res = await apiFetch(`/api/admin/anatomy/exercises/${id}/video`, { method: "DELETE" });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudo eliminar el video");
  return data;
}

export function resolveAnatomyVideoUrl(playbackUrl) {
  if (!playbackUrl) return null;
  if (/^https?:\/\//i.test(playbackUrl)) return playbackUrl;
  const base = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
  return `${base}/${String(playbackUrl).replace(/^\/+/, "")}`;
}
export async function fetchAnatomyExerciseProducts(exerciseId, { includeAgotado = false } = {}) {
  const qs = includeAgotado ? "?includeAgotado=true" : "";
  const res = await apiFetch(`/api/anatomy/exercises/${exerciseId}/products${qs}`);
  if (!res.ok) throw new Error("No se pudieron cargar los productos recomendados");
  return res.json();
}

export async function setAnatomyExerciseProducts(exerciseId, productIds) {
  const res = await apiFetch(`/api/admin/anatomy/exercises/${exerciseId}/products`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productIds),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "No se pudieron guardar los productos recomendados");
  return data;
}

export async function fetchCategories() {
  const res = await apiFetch("/api/categories");
  if (!res.ok) throw new Error("No se pudieron cargar las categorías");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function fetchProductsByCategory(categoryId) {
  const res = await apiFetch(`/api/products/category/${categoryId}`);
  if (!res.ok) throw new Error("No se pudieron cargar los productos");
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}