import { companyInfo } from '../data/company';

export function getCompanyInfo() {
  return companyInfo;
}

export async function submitEnquiry(payload) {
  const backendHost = import.meta.env.VITE_BACKEND_HOST || '';
  const response = await fetch(`${backendHost}/purity/v1/leads/contactus/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error('Enquiry submission failed');
  }
  return response.json().catch(() => ({ ok: true }));
}
