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
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  flights: {
    getAll: () => request('GET', '/flights'),
    create: (body) => request('POST', '/flights', body),
    update: (id, body) => request('PATCH', `/flights/${id}`, body),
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
  passengers: {
    getAll: () => request('GET', '/passengers'),
    create: (body) => request('POST', '/passengers', body),
    update: (id, body) => request('PATCH', `/passengers/${id}`, body),
    delete: (id) => request('DELETE', `/passengers/${id}`),
  },
};
