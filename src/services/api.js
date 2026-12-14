const REQUEST_TIMEOUT_MS = 10000;

export async function submitEnquiry(payload) {
  const fullName = String(payload?.full_name || '').trim();
  const phone = String(payload?.phone_number || '').replace(/[\s\-()]/g, '');
  const service = String(payload?.service_required || '').trim();

  if (fullName.length < 2) {
    throw new Error('Please enter your full name.');
  }
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  if (!service) {
    throw new Error('Please select the service you are looking for.');
  }

  const host = (import.meta.env.VITE_BACKEND_HOST || '').replace(/\/+$/, '');
  const endpoint = `${host}/purity/v1/leads/contactus/submit`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        full_name: fullName,
        phone_number: phone,
        service_required: service,
      }),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const data = isJson ? await response.json().catch(() => null) : null;

    if (!response.ok) {
      const serverMsg = data?.message || data?.error || `Request failed (${response.status})`;
      const error = new Error(serverMsg);
      error.status = response.status;
      throw error;
    }

    if (!isJson || !data) {
      throw new Error('Unexpected server response. Please call us directly on +91 6366 333 444.');
    }

    if (data.success === false) {
      throw new Error(data.message || 'Unable to submit enquiry. Please check your details.');
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again or call +91 6366 333 444.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
