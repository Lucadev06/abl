const BASE = 'http://localhost:8080/api/tree';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const insertNode   = (value) => request('/insert', { method: 'POST', body: JSON.stringify({ value }) });
export const deleteNode   = (value) => request('/delete', { method: 'POST', body: JSON.stringify({ value }) });
export const traversal    = (type)  => request(`/traversal?type=${type}`);
export const searchNode   = (value) => request(`/search?value=${value}`);
export const clearTree    = ()      => request('/clear', { method: 'DELETE' });
