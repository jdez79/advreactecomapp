// fallback src on <img onError>
export const placeholder = "https://via.placeholder.com/300x300?text=No+Image";
export function handleImageError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = placeholder;
}
