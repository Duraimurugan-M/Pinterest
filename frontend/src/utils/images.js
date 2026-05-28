const apiOrigin = new URL(import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api").origin;

export const getImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith(`${apiOrigin}/uploads/`)) return url.replace(apiOrigin, "");
  if (url.startsWith("http://localhost:5000/uploads/")) return url.replace("http://localhost:5000", "");
  if (url.startsWith("http://127.0.0.1:5000/uploads/")) return url.replace("http://127.0.0.1:5000", "");
  return url;
};
