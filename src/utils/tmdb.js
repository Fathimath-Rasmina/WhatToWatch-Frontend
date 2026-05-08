// ─── TMDB Image URL Builders ──────────────────────────────────────

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

/**
 * Build a poster URL.
 * @param {string} posterPath — e.g. "/abc123.jpg"
 * @param {'w200'|'w342'|'w500'|'w780'|'original'} size
 */
export const getPosterUrl = (posterPath, size = 'w500') => {
  if (!posterPath) return null;
  return `${TMDB_IMAGE_BASE}/${size}${posterPath}`;
};

/**
 * Build a backdrop URL (wider images for hero sections).
 * @param {string} backdropPath
 * @param {'w780'|'w1280'|'original'} size
 */
export const getBackdropUrl = (backdropPath, size = 'w1280') => {
  if (!backdropPath) return null;
  return `${TMDB_IMAGE_BASE}/${size}${backdropPath}`;
};

/**
 * Build a small thumbnail URL (for lists / search results).
 * @param {string} posterPath
 */
export const getThumbUrl = (posterPath) => getPosterUrl(posterPath, 'w200');

/**
 * Fallback poster placeholder (simple SVG data URI).
 */
export const POSTER_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='750' fill='%23141414'%3E%3Crect width='500' height='750'/%3E%3Ctext x='50%25' y='50%25' fill='%23525252' font-family='sans-serif' font-size='24' text-anchor='middle' dy='.35em'%3ENo Poster%3C/text%3E%3C/svg%3E";
