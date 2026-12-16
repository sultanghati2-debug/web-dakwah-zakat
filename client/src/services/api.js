import axios from 'axios';

const baseURL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api/v1';

export const AUTH_TOKEN_KEY = 'sakinah_auth_token';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const healthService = {
  check: async () => {
    const { data } = await api.get('/health');
    return data;
  },
};

export const authService = {
  register: async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },
  login: async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },
};

export const profileService = {
  get: async () => {
    const { data } = await api.get('/profile');
    return data;
  },
  update: async (payload) => {
    const { data } = await api.put('/profile', payload);
    return data;
  },
  changePassword: async (payload) => {
    const { data } = await api.put('/profile/password', payload);
    return data;
  },
};

export const edukasiService = {
  getAll: async (kategori) => {
    const params = kategori && kategori !== 'semua' ? { kategori } : {};
    const { data } = await api.get('/edukasi', { params });
    return data;
  },
  getBySlug: async (slug) => {
    const { data } = await api.get(`/edukasi/${encodeURIComponent(slug)}`);
    return data;
  },
  getMustahik: async () => {
    const { data } = await api.get('/edukasi/mustahik');
    return data;
  },
};

export const panduanService = {
  getAll: async (jenis) => {
    const params = jenis ? { jenis } : {};
    const { data } = await api.get('/panduan', { params });
    return data;
  },
  getNiat: async () => {
    const { data } = await api.get('/panduan/niat');
    return data;
  },
  getDoa: async () => {
    const { data } = await api.get('/panduan/doa');
    return data;
  },
  getDetail: async (id) => {
    const { data } = await api.get(`/panduan/${id}`);
    return data;
  },
};

export const kalkulatorService = {
  getNisab: async () => {
    const { data } = await api.get('/kalkulator/nisab');
    return data;
  },
  hitung: async (payload) => {
    const { data } = await api.post('/kalkulator/hitung', payload);
    return data;
  },
};

export const faqService = {
  getAll: async (kategori) => {
    const params = kategori && kategori !== 'semua' ? { kategori } : {};
    const { data } = await api.get('/faq', { params });
    return data;
  },
  search: async (q, kategori) => {
    const params = { q };
    if (kategori && kategori !== 'semua') params.kategori = kategori;
    const { data } = await api.get('/faq/search', { params });
    return data;
  },
  getKategori: async () => {
    const { data } = await api.get('/faq/kategori');
    return data;
  },
  getRujukan: async () => {
    const { data } = await api.get('/faq/rujukan');
    return data;
  },
};

export default api;
