import { create } from 'zustand'
import { persist, type PersistStorage } from 'zustand/middleware'
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito'
import { defaultStorage as amplifyLocalStorage, sessionStorage as amplifySessionStorage } from 'aws-amplify/utils'
import { AUTH_BACKEND } from '../api/authBackend'
import { MFA_ENABLED, mockAuthApi } from '../api/mockAuthApi'
import { cognitoAuthApi } from '../api/cognitoAuthApi'
import { resolveAuthError } from '../api/cognitoErrors'
import type { AuthUser } from '../api/types'

export { MFA_ENABLED }

type AuthStatus = 'unknown' | 'authenticated' | 'unauthenticated'

interface AuthStore {
  user: AuthUser | null
  /** `'unknown'` only during the bootstrap probe on first load. */
  status: AuthStatus
  /** Set once credentials are accepted but an MFA code is still required. */
  mfaStep: 'sms' | 'totp' | null
  /** Whether the session should survive closing the browser (localStorage) or not (sessionStorage). */
  rememberMe: boolean
  isSubmitting: boolean
  error: string | null

  bootstrap: () => Promise<void>
  login: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<'authenticated' | 'mfa-required' | 'error'>
  verifyMfa: (code: string) => Promise<boolean>
  cancelMfa: () => void
  logout: () => Promise<void>
  clearError: () => void
}

interface PersistedAuth {
  user: AuthUser | null
  rememberMe: boolean
}

/**
 * Backs the persisted slice by localStorage when "remember me" was checked,
 * sessionStorage otherwise — so an unchecked session disappears when the
 * browser closes instead of lingering on a shared machine. Under the Cognito
 * backend this only ever caches `user` for a flash-free first paint; the
 * session of record lives in Amplify's own token storage, routed by the same
 * rule (see `login` and `bootstrap` below).
 */
const authStorage: PersistStorage<PersistedAuth> = {
  getItem: (name) => {
    const raw = localStorage.getItem(name) ?? sessionStorage.getItem(name)
    return raw ? JSON.parse(raw) : null
  },
  setItem: (name, value) => {
    const raw = JSON.stringify(value)
    if (value.state.rememberMe) {
      localStorage.setItem(name, raw)
      sessionStorage.removeItem(name)
    } else {
      sessionStorage.setItem(name, raw)
      localStorage.removeItem(name)
    }
  },
  removeItem: (name) => {
    localStorage.removeItem(name)
    sessionStorage.removeItem(name)
  },
}

/** Guards against a double bootstrap (React Strict Mode's double-invoke, or a second `<AuthGate>` mount). */
let bootstrapped = false

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      status: 'unknown',
      mfaStep: null,
      rememberMe: true,
      isSubmitting: false,
      error: null,

      bootstrap: async () => {
        if (bootstrapped) return
        bootstrapped = true

        if (AUTH_BACKEND !== 'cognito') {
          // zustand-persist has already rehydrated `user` synchronously by the time this runs.
          set({ status: get().user ? 'authenticated' : 'unauthenticated' })
          return
        }

        // The previous session's storage choice isn't recorded anywhere new —
        // probe localStorage first, then sessionStorage, exactly mirroring
        // `authStorage.getItem`'s own `?? ` fallback above. Whichever answers
        // stays the active provider for the rest of the tab's life, so a
        // later silent refresh writes back to where the tokens were read from.
        for (const storage of [amplifyLocalStorage, amplifySessionStorage]) {
          cognitoUserPoolsTokenProvider.setKeyValueStorage(storage)
          const user = await cognitoAuthApi.currentSession()
          if (user) {
            set({ user, status: 'authenticated' })
            return
          }
        }
        set({ user: null, status: 'unauthenticated' })
      },

      login: async (email, password, rememberMe) => {
        set({ isSubmitting: true, error: null })
        try {
          if (AUTH_BACKEND !== 'cognito') {
            const res = await mockAuthApi.login(email, password)
            if (res.mfaRequired) {
              set({ isSubmitting: false, mfaStep: 'totp', rememberMe })
              return 'mfa-required'
            }
            set({
              isSubmitting: false,
              user: res.user ?? null,
              status: 'authenticated',
              mfaStep: null,
              rememberMe,
            })
            return 'authenticated'
          }

          cognitoUserPoolsTokenProvider.setKeyValueStorage(
            rememberMe ? amplifyLocalStorage : amplifySessionStorage,
          )
          const outcome = await cognitoAuthApi.login(email, password)
          if (outcome.kind === 'mfa-required') {
            set({ isSubmitting: false, mfaStep: outcome.method, rememberMe })
            return 'mfa-required'
          }
          set({
            isSubmitting: false,
            user: outcome.user,
            status: 'authenticated',
            mfaStep: null,
            rememberMe,
          })
          return 'authenticated'
        } catch (err) {
          set({ isSubmitting: false, error: resolveAuthError(err, 'error.loginFailed') })
          return 'error'
        }
      },

      verifyMfa: async (code) => {
        set({ isSubmitting: true, error: null })
        try {
          const user =
            AUTH_BACKEND === 'cognito'
              ? await cognitoAuthApi.verifyMfa(code)
              : (await mockAuthApi.verifyMfa(code)).user
          set({ isSubmitting: false, user, status: 'authenticated', mfaStep: null })
          return true
        } catch (err) {
          set({ isSubmitting: false, error: resolveAuthError(err, 'error.mfaFailed') })
          return false
        }
      },

      cancelMfa: () => set({ mfaStep: null, error: null }),

      logout: async () => {
        if (AUTH_BACKEND === 'cognito') {
          // Clears local state even if the remote call fails — a screen stuck
          // on "still signed in" is worse than a local session that outlives
          // a revoked one by a few seconds.
          await cognitoAuthApi.logout().catch(() => {})
        }
        set({ user: null, status: 'unauthenticated', mfaStep: null, error: null })
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'hidra-auth',
      storage: authStorage,
      partialize: (s) => ({ user: s.user, rememberMe: s.rememberMe }),
    },
  ),
)
