// ─── TMDB Genre ID → Name Map ─────────────────────────────────────

export const GENRE_MAP = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
  // TV-specific genres
  10759: 'Action & Adventure',
  10762: 'Kids',
  10763: 'News',
  10764: 'Reality',
  10765: 'Sci-Fi & Fantasy',
  10766: 'Soap',
  10767: 'Talk',
  10768: 'War & Politics',
};

/**
 * Convert a genre ID to its name.
 * @param {number} genreId
 * @returns {string}
 */
export const getGenreName = (genreId) => GENRE_MAP[genreId] || 'Unknown';

/**
 * Convert an array of genre IDs to an array of names.
 * @param {number[]} genreIds
 * @returns {string[]}
 */
export const getGenreNames = (genreIds = []) =>
  genreIds.map(getGenreName).filter((name) => name !== 'Unknown');

/**
 * Get all genre entries as { id, name } array (useful for pickers).
 * Filters to "main" movie/TV genres only.
 */
export const getAllGenres = () =>
  Object.entries(GENRE_MAP).map(([id, name]) => ({
    id: Number(id),
    name,
  }));


// ─── Language Code → Name Map ─────────────────────────────────────

export const LANGUAGE_MAP = {
  en: 'English',
  ko: 'Korean',
  ja: 'Japanese',
  zh: 'Chinese',
  hi: 'Hindi',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ru: 'Russian',
  th: 'Thai',
  tr: 'Turkish',
  ar: 'Arabic',
  ta: 'Tamil',
  te: 'Telugu',
  ml: 'Malayalam',
  id: 'Indonesian',
  tl: 'Filipino',
  pl: 'Polish',
  sv: 'Swedish',
  da: 'Danish',
  no: 'Norwegian',
  nl: 'Dutch',
};

/**
 * Convert a language code to its name.
 * @param {string} langCode — e.g. "ko"
 * @returns {string}
 */
export const getLanguageName = (langCode) =>
  LANGUAGE_MAP[langCode] || langCode?.toUpperCase() || 'Unknown';

/**
 * Get all language entries as { code, name } array (useful for pickers).
 */
export const getAllLanguages = () =>
  Object.entries(LANGUAGE_MAP).map(([code, name]) => ({
    code,
    name,
  }));
