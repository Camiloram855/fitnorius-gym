export const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif,image/avif";

export function validateUpload(file) {
  if (file.size > 10 * 1024 * 1024) throw new Error("La imagen supera el máximo de 10 MB.");
  if (!IMAGE_TYPES.split(",").includes(file.type)) throw new Error("Selecciona una imagen JPG, PNG, WEBP, GIF o AVIF.");
}

export async function readUpload(response) {
  const data = await response.json().catch(() => null);
  if (response.ok && data?.imageUrl) return data;
  const messages = {
    400: data?.message,
    401: "Vuelve a iniciar sesión.",
    403: "Se requieren permisos de administrador.",
    413: "El archivo supera el límite de subida.",
    502: "El servicio de almacenamiento no está disponible.",
  };
  throw new Error((messages[response.status] || "No se pudo confirmar el guardado de la imagen.") + " (HTTP " + response.status + ")");
}
