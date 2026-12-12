import { handleOfflineRequest } from './offlineApi';

const TOKEN_KEY = 'agentathon_token';
const isFileOrigin = typeof window !== 'undefined' && window.location.protocol === 'file:';
const API_BASE = isFileOrigin ? 'http://localhost:5000/api' : '/api';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const token = auth ? getStoredToken() : '';
  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // If user already holds an offline session token on file://, keep using local offline store cleanly
  if (isFileOrigin && auth && token.startsWith('offline:')) {
    return handleOfflineRequest(path, { method, body, token });
  }

  const controller = isFileOrigin ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 1400) : null;

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller ? controller.signal : undefined
    });
    if (timer) clearTimeout(timer);

    const text = await res.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text };
      }
    }

    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  } catch (err) {
    if (timer) clearTimeout(timer);
    // Only fall back to localStorage store if opened directly via file:// AND backend server is not running
    const isNetworkFailure = err?.name === 'AbortError' || err instanceof TypeError;
    if (isFileOrigin && isNetworkFailure) {
      return handleOfflineRequest(path, { method, body, token });
    }
    throw err;
  }
}

export const authApi = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: () => request('/auth/me', { auth: true })
};

export const teamApi = {
  getMine: () => request('/teams/me', { auth: true }),
  updateMine: (payload) => request('/teams/me', { method: 'PUT', body: payload, auth: true })
};

export const submissionApi = {
  getMine: () => request('/submissions/me', { auth: true }),
  saveMine: (payload) => request('/submissions/me', { method: 'PUT', body: payload, auth: true })
};

export const publicApi = {
  getEvent: () => request('/public/event'),
  getShortlist: () => request('/public/shortlist'),
  getResults: () => request('/public/results'),
  sendContact: (payload) => request('/public/contact', { method: 'POST', body: payload })
};

export const adminApi = {
  getStats: () => request('/admin/stats', { auth: true }),
  getTeams: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, val]) => Boolean(val))
    ).toString();
    return request(`/admin/teams${qs ? `?${qs}` : ''}`, { auth: true });
  },
  updateTeamStatus: (id, payload) =>
    request(`/admin/teams/${id}/status`, { method: 'PATCH', body: payload, auth: true }),
  getSubmissions: () => request('/admin/submissions', { auth: true }),
  evaluateSubmission: (id, payload) =>
    request(`/admin/submissions/${id}/evaluate`, { method: 'PUT', body: payload, auth: true }),
  getAnnouncements: () => request('/admin/announcements', { auth: true }),
  createAnnouncement: (payload) =>
    request('/admin/announcements', { method: 'POST', body: payload, auth: true }),
  updateAnnouncement: (id, payload) =>
    request(`/admin/announcements/${id}`, { method: 'PATCH', body: payload, auth: true }),
  deleteAnnouncement: (id) =>
    request(`/admin/announcements/${id}`, { method: 'DELETE', auth: true }),
  getContacts: () => request('/admin/contacts', { auth: true }),
  updateContactStatus: (id, status) =>
    request(`/admin/contacts/${id}`, { method: 'PATCH', body: { status }, auth: true }),
  getSettings: () => request('/admin/settings', { auth: true }),
  updateSettings: (payload) =>
    request('/admin/settings', { method: 'PUT', body: payload, auth: true })
};
