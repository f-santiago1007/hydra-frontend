import { create } from 'zustand'
import { persist, type PersistStorage } from 'zustand/middleware'
import { MFA_ENABLED, mockAuthApi } from '../api/mockAuthApi'
import type { AuthUser } from '../api/types'
import { t } from '../i18n'

export { MFA_ENABLED }

interface AuthStore {
  token: string | null
  user: AuthUser | null
  /** Set once credentials are accepted but an MFA code is still required. */
  mfaToken: string | null
  /** Whether the session should survive closing the browser (localStorage) or not (sessionStorage). */
  rememberMe: boolean
  isSubmitting: boolean
  error: string | null

  login: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<'authenticated' | 'mfa-required' | 'error'>
  verifyMfa: (code: string) => Promise<boolean>
  cancelMfa: () => void
  logout: () => void
  clearError: () => void
}

interface PersistedAuth {
  token: string | null
  user: AuthUser | null
  rememberMe: boolean
}

/**
 * Backs the persisted slice by localStorage when "remember me" was checked,
 * sessionStorage otherwise — so an unchecked session disappears when the
 * browser closes instead of lingering on a shared machine.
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

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      mfaToken: null,
      rememberMe: true,
      isSubmitting: false,
      error: null,

      login: async (email, password, rememberMe) => {
        set({ isSubmitting: true, error: null })
        try {
          const res = await mockAuthApi.login(email, password)
          if (res.mfaRequired) {
            set({ isSubmitting: false, mfaToken: res.mfaToken ?? null, rememberMe })
            return 'mfa-required'
          }
          set({
            isSubmitting: false,
            token: res.token ?? null,
            user: res.user ?? null,
            mfaToken: null,
            rememberMe,
          })
          return 'authenticated'
        } catch (err) {
          set({
            isSubmitting: false,
            error: err instanceof Error ? err.message : t('error.loginFailed'),
          })
          return 'error'
        }
      },

      verifyMfa: async (code) => {
        const { mfaToken } = get()
        set({ isSubmitting: true, error: null })
        try {
          const res = await mockAuthApi.verifyMfa(mfaToken ?? '', code)
          set({ isSubmitting: false, token: res.token, user: res.user, mfaToken: null })
          return true
        } catch (err) {
          set({
            isSubmitting: false,
            error: err instanceof Error ? err.message : t('error.mfaFailed'),
          })
          return false
        }
      },

      cancelMfa: () => set({ mfaToken: null, error: null }),

      logout: () => set({ token: null, user: null, mfaToken: null, error: null }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'hidra-auth',
      storage: authStorage,
      partialize: (s) => ({ token: s.token, user: s.user, rememberMe: s.rememberMe }),
    },
  ),
)
