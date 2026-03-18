const BASE = 'http://localhost:5000/api';

export const getContent = (filters) => {
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, value]) => value !== '')
  );
  
  return fetch(`${BASE}/content?limit=20&${new URLSearchParams(cleanFilters)}`)
    .then(r => r.json());
};
export const createContent = (data) =>
    fetch(`${BASE}/content`, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) }).then(r => r.json());

export const updateContent = (id, data) =>
    fetch(`${BASE}/content/${id}`, { method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) }).then(r => r.json());

export const deleteContent = (id) =>
    fetch(`${BASE}/content/${id}`, { method: 'DELETE' }).then(r => r.json());