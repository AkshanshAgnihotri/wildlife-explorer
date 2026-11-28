const API_BASE = import.meta.env.VITE_API_BASE || '';
const TOKEN_KEY = 'wildlife_explorer_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request(path, options = {}) {
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}/api${path}`, { ...options, headers });
  const raw = response.status === 204 ? '' : await response.text();
  let data = null;

  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error(`API returned non-JSON (${response.status}). Check the backend server and endpoint.`);
    }
  }

  if (!response.ok) throw new Error(data?.error || `Request failed (${response.status}).`);
  return data;
}

const json = (method, body) => ({ method, body: JSON.stringify(body) });

export const wildlifeApi = {
  getAnimals: (params = {}) => request(`/animals?${new URLSearchParams(params)}`),
  getAnimal: (id) => request(`/animals/${id}`),
  getFacets: () => request('/animals/facets'),
  getStats: () => request('/stats'),
  login: (body) => request('/auth/login', json('POST', body)),
  register: (body) => request('/auth/register', json('POST', body)),
  me: () => request('/auth/me'),
  getFavorites: () => request('/favorites'),
  addFavorite: (id) => request(`/favorites/${id}`, { method: 'POST' }),
  removeFavorite: (id) => request(`/favorites/${id}`, { method: 'DELETE' }),
  getSightings: (params = {}) => request(`/sightings?${new URLSearchParams({ pageSize: 100, ...params })}`),
  addSighting: (body) => request('/sightings', json('POST', body)),
  updateSighting: (id, body) => request(`/sightings/${id}`, json('PUT', body)),
  deleteSighting: (id) => request(`/sightings/${id}`, { method: 'DELETE' }),
};
