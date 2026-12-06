// Shared API client for the RapidStack backend.
//
// The backend base URL comes from the Vite env var VITE_API_URL.
// - Local development: set VITE_API_URL=http://localhost:5000 (see .env.example)
// - Production: set VITE_API_URL to the deployed backend URL.
// When unset, requests go to the same origin (relative /api/...) so the
// site can be served behind a reverse proxy that also serves the API.
// Never hardcode a localhost URL in production code.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const apiBase = API_BASE;

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

/**
 * Submit a contact-form enquiry to the backend.
 * payload: { name, email, phone?, company?, projectType?, budget?, timeline?, description }
 * Returns the parsed JSON body. Throws an Error with a user-friendly
 * message when the request fails or the backend reports a problem.
 */
export async function submitContact(payload) {
  let response;
  try {
    response = await fetch(apiUrl('/api/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    // Network failure (backend down, wrong VITE_API_URL, offline, ...).
    throw new Error('Could not reach the server. Please check your connection and try again.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response (proxy error page, etc.).
    throw new Error('Unexpected server response. Please try again later.');
  }

  if (!response.ok || !data || data.success !== true) {
    const fieldErrors = data && data.errors ? data.errors : null;
    const error = new Error(
      (data && data.message) || 'Failed to send message. Please try again.',
    );
    error.status = response.status;
    error.fieldErrors = fieldErrors;
    throw error;
  }
  return data;
}
