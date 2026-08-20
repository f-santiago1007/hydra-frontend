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

/** Shared by MFA, signup confirmation and password reset — one code to remember while demoing. */
const DEMO_CODE = '123456'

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

/** No real user store behind the mock — any well-formed e-mail "logs in", named after its local part. */
function nameFromEmail(email: string) {
  const local = email.trim().split('@')[0] ?? ''
  return local.charAt(0).toUpperCase() + local.slice(1)
}

export const mockAuthApi = {
  async login(email: string, password: string): Promise<LoginResult> {
    if (!email.trim() || !password) {
      return delayedError(t('error.invalidCredentials'))
    }

    if (MFA_ENABLED) {
      return delay({ mfaRequired: true })
    }

    return delay({ token: genToken('session'), user: { name: nameFromEmail(email), email: email.trim().toLowerCase() } })
  },

  async verifyMfa(code: string): Promise<MfaVerifyResult> {
    if (code.trim() !== DEMO_CODE) {
      return delayedError(t('error.invalidCode'))
    }
    return delay({ token: genToken('session'), user: { name: 'Demo', email: 'demo@hidra.io' } })
  },

  async register(_name: string, _email: string, _password: string): Promise<RegisterResult> {
    return delay({ ok: true })
  },

  async confirmSignUp(_email: string, code: string): Promise<void> {
    if (code.trim() !== DEMO_CODE) {
      return delayedError(t('error.invalidCode'))
    }
    await delay(undefined)
  },

  async resendSignUpCode(_email: string): Promise<void> {
    await delay(undefined)
  },

  async requestPasswordReset(_email: string): Promise<PasswordResetResult> {
    // Always resolves the same way regardless of whether the e-mail is
    // registered, so the response can't be used to enumerate accounts.
    return delay({ ok: true })
  },

  async confirmPasswordReset(_email: string, code: string, _newPassword: string): Promise<void> {
    if (code.trim() !== DEMO_CODE) {
      return delayedError(t('error.invalidCode'))
    }
    await delay(undefined)
  },
}
