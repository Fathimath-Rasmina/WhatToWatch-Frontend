import axios from 'axios';

// ─── Axios Instance ────────────────────────────────────────────────
const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Token Helpers ─────────────────────────────────────────────────
export const getAccessToken = () => localStorage.getItem('access_token');
export const getRefreshToken = () => localStorage.getItem('refresh_token');

export const setTokens = (access, refresh) => {
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
};

export const clearTokens = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
};

// ─── Request Interceptor — Attach Access Token ────────────────────
API.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor — Silent Refresh on 401 ─────────────────
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only attempt refresh for 401 errors, not on auth endpoints themselves
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/login') &&
      !originalRequest.url.includes('/register')
    ) {
      if (isRefreshing) {
        // Queue requests while refresh is in progress
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return API(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        clearTokens();
        window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        // SimpleJWT refresh endpoint
        const { data } = await axios.post(
          'http://localhost:8000/api/token/refresh/',
          { refresh: refreshToken }
        );

        const newAccess = data.access;
        setTokens(newAccess, refreshToken);
        processQueue(null, newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return API(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        clearTokens();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// ─── AUTH API ──────────────────────────────────────────────────────
export const auth = {
  register: (data) => API.post('/register/', data),
  login: (data) => API.post('/login/', data),
  profile: () => API.get('/profile/'),
};

// ─── PREFERENCES API ──────────────────────────────────────────────
export const preferences = {
  get: () => API.get('/preferences/'),
  update: (data) => API.put('/preferences/', data),
  create: (data) => API.post('/preferences/', data),
};

// ─── MOVIES API ───────────────────────────────────────────────────
export const movies = {
  trending: () => API.get('/movies/trending/'),
  trendingPersonal: () => API.get('/movies/trending/personal/'),
  search: (query) => API.get('/movies/search/', { params: { query } }),
  recommend: (params = {}) =>
    API.get('/movies/recommend/', { params }),
  explore: (params = {}) =>
    API.get('/movies/explore/', { params }),
  chat: (message) => API.post('/movies/chat/', { message }),
};

// ─── WATCHED API ──────────────────────────────────────────────────
export const watched = {
  list: (params = {}) =>
    API.get('/movies/watched/', { params }),
  add: (data) => API.post('/movies/watched/', data),
  update: (tmdbId, data) =>
    API.put(`/movies/watched/${tmdbId}/`, data),
  remove: (tmdbId) =>
    API.delete(`/movies/watched/${tmdbId}/`),
};

// ─── FAVORITES API ────────────────────────────────────────────────
export const favorites = {
  list: () => API.get('/movies/favorites/'),
  add: (data) => API.post('/movies/favorites/', data),
  remove: (tmdbId) =>
    API.delete(`/movies/favorites/${tmdbId}/`),
};

export default API;
