// Empty base = same server (or the Vite dev proxy).
const BASE = import.meta.env.VITE_API_URL || '';

export async function api(path, body) {
  const options = body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : undefined;
  const response = await fetch(BASE + '/api' + path, options);
  if (!response.ok) throw new Error('Request failed: ' + response.status);
  return response.json();
}
