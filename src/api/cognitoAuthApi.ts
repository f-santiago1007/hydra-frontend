import * as CognitoAuth from 'aws-amplify/auth'
import type { AuthUser } from './types'

/**
 * Namespace import so the wrapper methods below can reuse the same verb
 * names (`signUp`, `confirmSignUp`, ...) as the underlying SDK without
 * shadowing them — this file is the seam the rest of the app calls through,
 * mirroring `mockAuthApi.ts`'s call signatures so the two backends read the
 * same at each call site.
 */

export type LoginOutcome =
  | { kind: 'authenticated'; user: AuthUser }
  | { kind: 'mfa-required'; method: 'sms' | 'totp' }

async function currentAuthUser(): Promise<AuthUser> {
  const [{ username }, attributes] = await Promise.all([
    CognitoAuth.getCurrentUser(),
    CognitoAuth.fetchUserAttributes(),
  ])
  return { name: attributes.name ?? '', email: attributes.email ?? username }
}

export const cognitoAuthApi = {
  async login(email: string, password: string): Promise<LoginOutcome> {
    const { isSignedIn, nextStep } = await CognitoAuth.signIn({ username: email, password })
    if (isSignedIn) return { kind: 'authenticated', user: await currentAuthUser() }

    switch (nextStep.signInStep) {
      case 'CONFIRM_SIGN_IN_WITH_SMS_CODE':
        return { kind: 'mfa-required', method: 'sms' }
      case 'CONFIRM_SIGN_IN_WITH_TOTP_CODE':
        return { kind: 'mfa-required', method: 'totp' }
      default:
        // Force-password-change, first-time TOTP enrollment, etc. — not
        // modeled by this UI (the mock never modeled them either); surfaces
        // as a generic login failure rather than silently hanging.
        throw new Error('UnsupportedSignInStep')
    }
  },

  async verifyMfa(code: string): Promise<AuthUser> {
    const { isSignedIn } = await CognitoAuth.confirmSignIn({ challengeResponse: code })
    if (!isSignedIn) throw new Error('UnsupportedSignInStep')
    return currentAuthUser()
  },

  async register(name: string, email: string, password: string): Promise<void> {
    await CognitoAuth.signUp({ username: email, password, options: { userAttributes: { email, name } } })
  },

  async confirmSignUp(email: string, code: string): Promise<void> {
    await CognitoAuth.confirmSignUp({ username: email, confirmationCode: code })
  },

  async resendSignUpCode(email: string): Promise<void> {
    await CognitoAuth.resendSignUpCode({ username: email })
  },

  async requestPasswordReset(email: string): Promise<void> {
    await CognitoAuth.resetPassword({ username: email })
  },

  async confirmPasswordReset(email: string, code: string, newPassword: string): Promise<void> {
    await CognitoAuth.confirmResetPassword({ username: email, confirmationCode: code, newPassword })
  },

  async logout(): Promise<void> {
    await CognitoAuth.signOut()
  },

  /** Resolves the current session's user, or `null` when nobody is signed in. */
  async currentSession(): Promise<AuthUser | null> {
    try {
      await CognitoAuth.getCurrentUser()
      return await currentAuthUser()
    } catch {
      return null
    }
  },
}
