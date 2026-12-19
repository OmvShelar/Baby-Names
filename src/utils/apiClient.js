const API_BASE = (process.env.REACT_APP_API_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'pickbaby_admin_token';

export function getAdminToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function clearAdminToken() {
  setAdminToken('');
}

async function apiFetch(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const fetchHealth = () => apiFetch('/api/health');
export const fetchPublicCms = () => apiFetch('/api/cms');
export const seedCms = (payload) =>
  apiFetch('/api/cms/seed', { method: 'POST', body: JSON.stringify(payload) });

export const unlockAdminApi = (passcode) =>
  apiFetch('/api/admin/unlock', { method: 'POST', body: JSON.stringify({ passcode }) });

export const fetchAdminSettings = () => apiFetch('/api/admin/settings');
export const updateAdminSettingsApi = (patch) =>
  apiFetch('/api/admin/settings', { method: 'PUT', body: JSON.stringify(patch) });

export const updateCmsSectionApi = (sectionKey, value) =>
  apiFetch(`/api/cms/section/${encodeURIComponent(sectionKey)}`, {
    method: 'PUT',
    body: JSON.stringify({ value }),
  });

export const importCmsApi = (payload) =>
  apiFetch('/api/cms/import', { method: 'POST', body: JSON.stringify(payload) });

export const resetCmsApi = (payload) =>
  apiFetch('/api/cms/reset', { method: 'POST', body: JSON.stringify(payload) });

export const generateAiBlogApi = (payload) =>
  apiFetch('/api/ai/generate-blog', { method: 'POST', body: JSON.stringify(payload) });

export const generateAiImageApi = (payload) =>
  apiFetch('/api/ai/generate-image', { method: 'POST', body: JSON.stringify(payload) });
