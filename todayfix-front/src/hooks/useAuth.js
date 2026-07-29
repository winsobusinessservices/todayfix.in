/**
 * useAuth.js
 *
 * Convenience hook for all auth operations.
 *
 * Backend specifics handled here:
 *  - Login: POST /auth/login → TokenResponse (has accessToken + user)
 *  - Register: POST /auth/register → UserDto only (no token).
 *    So we auto-login after successful registration.
 *  - Logout: POST /auth/logout → 204, then clear local state
 *
 * Role check: user.roles is a Set<RoleDto> where each RoleDto has { id, name }
 *   ADMIN role → { name: "ADMIN" }
 */

import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { loginApi, logoutApi, registerApi } from '../api/authApi.js'
import { useAuthStore } from '../store/authStore.js'

export function useAuth() {
  const navigate = useNavigate()
  const store = useAuthStore()

  // ── Login ──────────────────────────────────────────────────────────────────
  const loginMutation = useMutation({
    mutationFn: ({ email, password }) => loginApi(email, password),
    onMutate: () => {
      store.setLoading(true)
      store.setError(null)
    },
    onSuccess: (data) => {
      // data = { accessToken, refreshToken, expiresIn, tokenType, user }
      store.setSession(data)
      store.setLoading(false)

      // Redirect: admins → /admin, others → /
      const isAdmin = checkAdmin(data.user)
      navigate(isAdmin ? '/admin' : '/', { replace: true })
    },
    onError: (error) => {
      const message = extractError(error, 'Login failed. Check your credentials.')
      store.setError(message)
      store.setLoading(false)
    },
  })

  // ── Register ───────────────────────────────────────────────────────────────
  // Backend returns UserDto on register (not a token), so we auto-login after.
  const registerMutation = useMutation({
    mutationFn: async ({ name, email, password }) => {
      // Step 1: register
      await registerApi(name, email, password)
      // Step 2: auto-login to get tokens
      return loginApi(email, password)
    },
    onMutate: () => {
      store.setLoading(true)
      store.setError(null)
    },
    onSuccess: (data) => {
      store.setSession(data)
      store.setLoading(false)
      navigate('/', { replace: true })
    },
    onError: (error) => {
      const message = extractError(error, 'Registration failed. Please try again.')
      store.setError(message)
      store.setLoading(false)
    },
  })

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = async () => {
    await logoutApi()
    store.clearSession()
    navigate('/login', { replace: true })
  }

  return {
    user: store.user,
    accessToken: store.accessToken,
    isLoading: store.isLoading,
    error: store.error,
    isLoggedIn: store.isLoggedIn(),
    isAdmin: store.isAdmin(),

    login: loginMutation.mutate,
    loginPending: loginMutation.isPending,
    register: registerMutation.mutate,
    registerPending: registerMutation.isPending,
    logout,

    clearError: () => store.setError(null),
  }
}

// Backend returns roles as a plain String: "USER" or "ADMIN"
// Also handles array shapes defensively.
function checkAdmin(user) {
  if (!user?.roles) return false
  if (typeof user.roles === 'string') return user.roles === 'ADMIN'
  if (Array.isArray(user.roles)) {
    return user.roles.some((r) =>
      typeof r === 'string' ? r === 'ADMIN' : r?.name === 'ADMIN',
    )
  }
  return false
}

function extractError(error, fallback) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  )
}
