export const siteConfig = {
  brandName: 'SriStar Silver',
  phoneDisplay: '+91 6366 333 444',
  phoneHref: 'tel:+916366333444',
  whatsappHref:
    'https://wa.me/916366333444?text=Hello%20SriStar%20Silver%2C%20I%20would%20like%20to%20enquire%20about%20selling%20silver.',
  headOfficeMapUrl:
    'https://www.google.com/maps/search/?api=1&query=Anniamma+Arcade+Sampige+Road+18th+Cross+Malleshwaram+Bengaluru+560003',
};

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
