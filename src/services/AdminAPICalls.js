import { API_URL  } from './config';

function authHeaders() {
  const token = sessionStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function request(method, path, body) {
  const opts = { method, headers: authHeaders() };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API_URL}${path}`, opts);
  if (method === 'DELETE') return;
  const text = await res.text();
  if (!res.ok) {
    const parsed = text ? JSON.parse(text) : {};
    throw new Error(parsed.message || 'Request failed');
  }
  return text ? JSON.parse(text) : null;
}

export const api = {
  flights: {
    getAll: () => request('GET', '/flights'),
    getOne: (id) => request('GET', `/flights/${id}`),
    create: (body) => request('POST', '/flights', body),
    update: (id, body) => request('PATCH', `/flights/${id}`, body),
    addPassenger: (flightId, passengerId) => request('PATCH', `/flights/${flightId}/add-passenger/${passengerId}`),
    removePassenger: (flightId, passengerId) => request('PATCH', `/flights/${flightId}/remove-passenger/${passengerId}`),
    delete: (id) => request('DELETE', `/flights/${id}`),
  },
  airports: {
    getAll: () => request('GET', '/airports'),
    create: (body) => request('POST', '/airports', body),
    update: (id, body) => request('PATCH', `/airports/${id}`, body),
    delete: (id) => request('DELETE', `/airports/${id}`),
  },
  cities: {
    getAll: () => request('GET', '/cities'),
    create: (body) => request('POST', '/cities', body),
    update: (id, body) => request('PATCH', `/cities/${id}`, body),
    delete: (id) => request('DELETE', `/cities/${id}`),
  },
  gates: {
    getAll: () => request('GET', '/gates'),
    create: (body) => request('POST', '/gates', body),
    update: (id, body) => request('PATCH', `/gates/${id}`, body),
    delete: (id) => request('DELETE', `/gates/${id}`),
  },
  aircrafts: {
    getAll: () => request('GET', '/aircrafts'),
    create: (body) => request('POST', '/aircrafts', body),
  },
  users: {
    getAll: () => request('GET', '/users'),
    updateRole: (id, role) => request('PATCH', `/users/${id}/role`, { role }),
  },
  passengers: {
    getAll: () => request('GET', '/passengers'),
    create: (body) => request('POST', '/passengers', body),
    update: (id, body) => request('PATCH', `/passengers/${id}`, body),
    delete: (id) => request('DELETE', `/passengers/${id}`),
  },
};
