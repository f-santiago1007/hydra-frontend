import type { LoginResult, MfaVerifyResult, PasswordResetResult, RegisterResult } from './types'
import { t } from '../i18n'

/**
 * Mock auth service standing in for the AWS backend (Cognito or similar),
 * mirroring the delay/contract pattern used by `mockApi.ts`. Swap for
 * `httpClient` calls once the real auth endpoints are deployed.
 *
 * MFA is fully wired end-to-end but disabled by default until the backend
 * supports it — flip `MFA_ENABLED` (or set VITE_MFA_ENABLED=true) to turn it
 * on without touching the login/MFA UI.
 */

export const MFA_ENABLED = import.meta.env.VITE_MFA_ENABLED === 'true'

const NETWORK_DELAY_MS = 500

const DEMO_EMAIL = 'admin@hidra.io'
const DEMO_PASSWORD = 'hidra123'
const DEMO_MFA_CODE = '123456'
const DEMO_NAME = 'Admin'

function delay<T>(value: T, ms = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

async function delayedError(message: string, ms = NETWORK_DELAY_MS): Promise<never> {
  await delay(undefined, ms)
  throw new Error(message)
}

function genToken(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`
}

export const mockAuthApi = {
  async login(email: string, password: string): Promise<LoginResult> {
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      return delayedError(t('error.invalidCredentials'))
    }

    if (MFA_ENABLED) {
      return delay({ mfaRequired: true, mfaToken: genToken('mfa') })
    }

    return delay({ token: genToken('session'), user: { name: DEMO_NAME, email: DEMO_EMAIL } })
  },

  async verifyMfa(mfaToken: string, code: string): Promise<MfaVerifyResult> {
    if (!mfaToken) {
      return delayedError(t('error.mfaExpired'), 0)
    }
    if (code.trim() !== DEMO_MFA_CODE) {
      return delayedError(t('error.mfaInvalid'))
    }
    return delay({ token: genToken('session'), user: { name: DEMO_NAME, email: DEMO_EMAIL } })
  },

  async register(_name: string, email: string, _password: string): Promise<RegisterResult> {
    if (email.trim().toLowerCase() === DEMO_EMAIL) {
      return delayedError(t('error.emailTaken'))
    }
    return delay({ ok: true })
  },

  async requestPasswordReset(_email: string): Promise<PasswordResetResult> {
    // Always resolves the same way regardless of whether the e-mail is
    // registered, so the response can't be used to enumerate accounts.
    return delay({ ok: true })
  },
}
