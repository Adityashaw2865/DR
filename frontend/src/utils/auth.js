// ─── Admin session (backend-backed) ─────────────────────────────────────────
// Login now goes through the real backend (/api/auth/login), which returns
// a JWT. We store that token via api.js's setToken/getToken/clearToken and
// keep a small local session record just for quick UI checks (12h expiry
// mirrors the backend's JWT_EXPIRES_IN).

import { api, getToken, setToken, clearToken } from './api.js'

const SESSION_KEY = 'drsubhoneel_admin_session'
const SESSION_TTL_MS = 12 * 60 * 60 * 1000 // 12 hours — keep in sync with backend JWT_EXPIRES_IN

export function getSession() {
  const token = getToken()
  if (!token) return null

  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null

  try {
    const s = JSON.parse(raw)
    if (!s.expiresAt || Date.now() > s.expiresAt) {
      endSession()
      return null
    }
    return s
  } catch {
    return null
  }
}

// Calls the backend, stores the JWT + admin info on success, throws on failure.
export async function login(email, password) {
  const data = await api.post('/auth/login', { email, password })
  setToken(data.token)
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      admin: data.admin,
      loggedInAt: Date.now(),
      expiresAt: Date.now() + SESSION_TTL_MS,
    })
  )
  return data.admin
}

export function endSession() {
  clearToken()
  localStorage.removeItem(SESSION_KEY)
}