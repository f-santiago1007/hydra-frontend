import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export function RequireAuth({ children }: PropsWithChildren) {
  // `AuthGate` has already resolved bootstrap by the time any route mounts,
  // so `status` is never `'unknown'` here.
  const status = useAuthStore((s) => s.status)

  if (status !== 'authenticated') {
    // The attempted path is intentionally not carried over: signing in always
    // lands on the home screen (see POST_LOGIN_ROUTE in LoginPage).
    return <Navigate to="/login" replace />
  }

  return children
}
