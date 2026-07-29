/**
 * ProtectedRoute.jsx
 *
 * Wraps a route that requires authentication (and optionally a specific role).
 * If the user is not logged in → redirect to /login.
 * If `requireAdmin` is true and the user is not an ADMIN → redirect to /.
 */

import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore.js'

function ProtectedRoute({ requireAdmin = false }) {
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const accessToken = useAuthStore((state) => state.accessToken)

  const isLoggedIn = Boolean(accessToken && user)

  if (!isLoggedIn) {
    // Preserve the intended destination so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requireAdmin) {
    if (!hasRole(user, 'ADMIN')) {
      return <Navigate to="/" replace />
    }
  }

  return <Outlet />
}

function hasRole(user, expectedRole) {
  const roles = user?.roles
  if (!roles) return false
  if (typeof roles === 'string') return roles === expectedRole
  if (Array.isArray(roles)) {
    return roles.some((role) =>
      typeof role === 'string' ? role === expectedRole : role?.name === expectedRole,
    )
  }
  return roles?.name === expectedRole
}

export default ProtectedRoute
