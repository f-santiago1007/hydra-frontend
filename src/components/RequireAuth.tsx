import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export function RequireAuth({ children }: PropsWithChildren) {
  const token = useAuthStore((s) => s.token)

  if (!token) {
    // The attempted path is intentionally not carried over: signing in always
    // lands on the home screen (see POST_LOGIN_ROUTE in LoginPage).
    return <Navigate to="/login" replace />
  }

  return children
}
