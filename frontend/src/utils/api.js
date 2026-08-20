// ─── Central API helper ─────────────────────────────────────────────────────
// All backend calls go through here. Reads the JWT token (if any) from
// localStorage and attaches it as a Bearer token automatically.
//
// VITE_API_URL env var overrides this (e.g. for local dev pointing at
// localhost:5000). If it's not set, falls back to the deployed Render
// backend so production works without needing to configure env vars.
const API_BASE = import.meta.env.VITE_API_URL || 'https://dr-clinic-backend.onrender.com/api'

const TOKEN_KEY = 'drsubhoneel_admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

async function request(path, options = {}) {
  const token = getToken()

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // no JSON body (e.g. 204 responses)
  }

  if (!res.ok) {
    const message = (data && data.message) || `Request failed with status ${res.status}`
    const err = new Error(message)
    err.status = res.status

    // Session expired/invalid — clear it and let the app know so it can
    // kick the admin back to the login screen instead of showing silent
    // failures on every subsequent request.
    if (res.status === 401 && token) {
      clearToken()
      window.dispatchEvent(new CustomEvent('auth:expired'))
    }

    throw err
  }

  return data
}

export const api = {
  get:    (path)        => request(path, { method: 'GET' }),
  post:   (path, body)  => request(path, { method: 'POST',  body: JSON.stringify(body) }),
  put:    (path, body)  => request(path, { method: 'PUT',   body: JSON.stringify(body) }),
  patch:  (path, body)  => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (path)         => request(path, { method: 'DELETE' }),
}
