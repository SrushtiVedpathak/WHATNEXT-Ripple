// Base URL: since the frontend is served by the same Express server, relative paths work.
const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('wr_admin_token');
}

function setToken(token) {
  localStorage.setItem('wr_admin_token', token);
}

function clearToken() {
  localStorage.removeItem('wr_admin_token');
}

async function apiRequest(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    // no JSON body
  }

  if (!res.ok) {
    const message = (data && data.message) || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}

const api = {
  // Auth
  login: (username, password) =>
    apiRequest('/auth/login', { method: 'POST', body: { username, password } }),
  changePassword: (currentPassword, newPassword) =>
    apiRequest('/auth/change-password', {
      method: 'PUT',
      body: { currentPassword, newPassword },
      auth: true,
    }),

  // Scenarios
  getScenarios: () => apiRequest('/scenarios'),
  getScenario: (id) => apiRequest(`/scenarios/${id}`),
  getScenarioSituations: (id) => apiRequest(`/scenarios/${id}/situations`),
  createScenario: (data) => apiRequest('/scenarios', { method: 'POST', body: data, auth: true }),
  updateScenario: (id, data) => apiRequest(`/scenarios/${id}`, { method: 'PUT', body: data, auth: true }),
  deleteScenario: (id) => apiRequest(`/scenarios/${id}`, { method: 'DELETE', auth: true }),

  // Situations
  getSituation: (id) => apiRequest(`/situations/${id}`),
  createSituation: (data) => apiRequest('/situations', { method: 'POST', body: data, auth: true }),
  updateSituation: (id, data) => apiRequest(`/situations/${id}`, { method: 'PUT', body: data, auth: true }),
  deleteSituation: (id) => apiRequest(`/situations/${id}`, { method: 'DELETE', auth: true }),

  // Sessions
  startSession: (scenarioId) => apiRequest('/sessions/start', { method: 'POST', body: { scenarioId } }),
  getSession: (id) => apiRequest(`/sessions/${id}`),
  submitDecision: (id, payload) => apiRequest(`/sessions/${id}/decision`, { method: 'POST', body: payload }),
  getJourney: (id) => apiRequest(`/sessions/${id}/journey`),
};
