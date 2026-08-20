// ─── Simple localStorage-backed persistence helpers ────────────────────────
// NOTE: This app has no backend/API. Data is persisted to the browser's
// localStorage so it survives page refreshes on the SAME device/browser.
// It is still NOT shared across devices/users and is NOT a substitute for a
// real database. For a production clinic site, this data (and especially
// admin auth) should live behind a proper backend + database.

const PREFIX = 'drsubhoneel_'

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // localStorage can fail (private browsing, quota, etc.) — fail silently,
    // app still works in-memory for the current session.
  }
}

export function clearState(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    // ignore
  }
}
