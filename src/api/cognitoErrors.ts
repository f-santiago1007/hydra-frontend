import { AUTH_BACKEND } from './authBackend'
import { t, type TranslationKey } from '../i18n'

/**
 * Cognito discriminates its errors by `err.name` (the v6 SDK dropped the
 * v5-era `err.code` field). `UserNotFoundException` is folded into the same
 * copy as bad credentials on login, and swallowed by the reset-password flow
 * specifically (see `ForgotPasswordPage.tsx`) — either way the goal is the
 * same as the mock's `requestPasswordReset` already had: never reveal
 * whether an email is registered.
 */
export function mapCognitoError(err: unknown, fallback: TranslationKey): string {
  const name = err instanceof Error ? err.name : undefined
  switch (name) {
    case 'NotAuthorizedException':
    case 'UserNotFoundException':
      return t('error.invalidCredentials')
    case 'UserNotConfirmedException':
      return t('error.userNotConfirmed')
    case 'UsernameExistsException':
      return t('error.emailTaken')
    case 'CodeMismatchException':
      return t('error.invalidCode')
    case 'ExpiredCodeException':
      return t('error.codeExpired')
    case 'LimitExceededException':
    case 'TooManyRequestsException':
    case 'TooManyFailedAttemptsException':
      return t('error.tooManyAttempts')
    case 'InvalidPasswordException':
    case 'InvalidParameterException':
      return t('error.passwordPolicy')
    default:
      return t(fallback)
  }
}

/** Shared by every auth call site: the mock throws plain `Error`s with a translated message already in `.message`. */
export function resolveAuthError(err: unknown, fallback: TranslationKey): string {
  if (AUTH_BACKEND === 'cognito') return mapCognitoError(err, fallback)
  return err instanceof Error ? err.message : t(fallback)
}
