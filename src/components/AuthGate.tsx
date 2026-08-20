import { useEffect, type PropsWithChildren } from 'react'
import { useAuthStore } from '../store/authStore'

/**
 * Resolves session status once before anything else mounts, so no route —
 * `RequireAuth`-guarded or public — ever paints against a stale "logged out"
 * default while a persisted Cognito session is still being probed. The mock
 * backend resolves this synchronously; the Cognito backend resolves off a
 * local storage read with no network round-trip in the common case, so a
 * background fill stands in rather than a spinner that would itself flash
 * for longer than the gate is up.
 */
export function AuthGate({ children }: PropsWithChildren) {
  const status = useAuthStore((s) => s.status)
  const bootstrap = useAuthStore((s) => s.bootstrap)

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  if (status === 'unknown') return <div className="min-h-svh bg-hidra-bg" />

  return children
}
