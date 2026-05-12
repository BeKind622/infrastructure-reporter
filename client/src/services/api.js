const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  reports: {
    list: (params = {}) => {
      const qs = new URLSearchParams(
        Object.fromEntries(Object.entries(params).filter(([, v]) => v != null && v !== ''))
      ).toString();
      return request(`/api/reports${qs ? `?${qs}` : ''}`);
    },
    get:    (id)    => request(`/api/reports/${id}`),
    create: (form)  => request('/api/reports', { method: 'POST', body: form }),
    updateStatus: (id, status) =>
      request(`/api/reports/${id}/status`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ status })
      }),
    delete: (id) => request(`/api/reports/${id}`, { method: 'DELETE' })
  },
  ai: {
    chat: (messages) =>
      request('/api/ai/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ messages })
      })
  }
};
