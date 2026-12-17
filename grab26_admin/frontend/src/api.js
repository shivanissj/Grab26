import axios from 'axios';
export const api = axios.create({ baseURL: '/api/admin', withCredentials: true });
let token = null; export const setToken = (t) => { token = t; };
api.interceptors.request.use((c) => { if (token) c.headers.Authorization = 'Bearer ' + token; return c; });
api.interceptors.response.use((r) => r, async (e) => {
  const o = e.config;
  if (e.response?.status === 401 && !o._retry && !o.url.includes('/auth/')) {
    o._retry = true;
    try { const { data } = await axios.post('/api/admin/auth/refresh', {}, { withCredentials: true }); setToken(data.token); return api(o); } catch { setToken(null); location.href = '/login'; }
  }
  return Promise.reject(e);
});
