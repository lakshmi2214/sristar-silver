export async function submitEnquiry(payload) {
  const host = import.meta.env.VITE_BACKEND_HOST || '';
  const response = await fetch(`${host}/purity/v1/leads/contactus/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json().catch(() => ({ ok: true }));
}
