/**
 * authStore.js
 *
 * Zustand store for authentication state.
 *
 * State shape:
 *   user         – UserDto | null  (from backend: { id, email, name, image, roles: Set<RoleDto>, ... })
 *   accessToken  – string | null
 *   refreshToken – string | null
 *   isLoading    – boolean
 *   error        – string | null
 *
 * Roles: the backend returns roles as a Set<RoleDto> where each is { id, name }
 * e.g. [{ id: "...", name: "ADMIN" }]
 */

import { create } from 'zustand'
import { tokenStorage } from '../api/authApi.js'

// ── Bootstrap from localStorage ─────────────────────────────────────────────
const storedAccess = tokenStorage.getAccess()
const storedRefresh = tokenStorage.getRefresh()
let storedUser = null
try {
  const raw = localStorage.getItem('TF_USER')
  if (raw) storedUser = JSON.parse(raw)
} catch {
  /* ignore */
}

// ── Role check helper ────────────────────────────────────────────────────────
// Backend now returns roles as a plain String (e.g. "USER", "ADMIN").
// Handles all shapes defensively:
//   string: "ADMIN"
//   array of strings: ["ADMIN"] (legacy / future)
//   array of RoleDto: [{ id, name: "ADMIN" }] (legacy)
function hasAdminRole(user) {
  if (!user?.roles) return false
  // Plain string — the new backend shape
  if (typeof user.roles === 'string') return user.roles === 'ADMIN'
  // Array fallback
  if (Array.isArray(user.roles)) {
    return user.roles.some((r) =>
      typeof r === 'string' ? r === 'ADMIN' : r?.name === 'ADMIN',
    )
  }
  return false
}

// ── Store ────────────────────────────────────────────────────────────────────
export const useAuthStore = create((set, get) => ({
  user: storedUser,
  accessToken: storedAccess,
  refreshToken: storedRefresh,
  isLoading: false,
  error: null,

  /**
   * Called after a successful login API response.
   * data = { accessToken, refreshToken, expiresIn, tokenType, user }
   */
  setSession: (authResponse) => {
    const { accessToken, refreshToken, user } = authResponse
    tokenStorage.setTokens(accessToken, refreshToken)
    localStorage.setItem('TF_USER', JSON.stringify(user))
    set({ user, accessToken, refreshToken, error: null, isLoading: false })
  },

  /** Update tokens after a silent refresh */
  updateTokens: (accessToken, refreshToken) => {
    tokenStorage.setTokens(accessToken, refreshToken)
    set({ accessToken, refreshToken })
  },

  /** Clear everything on logout or session expiry */
  clearSession: () => {
    tokenStorage.clear()
    localStorage.removeItem('TF_USER')
    set({ user: null, accessToken: null, refreshToken: null, error: null, isLoading: false })
  },

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  // Computed
  isLoggedIn: () => Boolean(get().accessToken && get().user),
  isAdmin: () => hasAdminRole(get().user),
}))

// ── Global event listeners ───────────────────────────────────────────────────

window.addEventListener('auth:tokensRefreshed', (event) => {
  const { accessToken, refreshToken } = event.detail
  useAuthStore.getState().updateTokens(accessToken, refreshToken)
})

window.addEventListener('auth:sessionExpired', () => {
  useAuthStore.getState().clearSession()
  window.location.href = '/login'
})
