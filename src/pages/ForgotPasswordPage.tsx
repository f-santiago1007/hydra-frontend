import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CircleCheck, Eye, EyeOff, KeyRound, Lock, Mail } from 'lucide-react'
import clsx from 'clsx'
import { AUTH_BACKEND } from '../api/authBackend'
import { mockAuthApi } from '../api/mockAuthApi'
import { cognitoAuthApi } from '../api/cognitoAuthApi'
import { resolveAuthError } from '../api/cognitoErrors'
import { t } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { AuthShell } from '../components/AuthShell'
import { PasswordRequirementsList, isPasswordValid } from '../components/PasswordRequirements'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../components/ui/hover-card'
import { ErrorText, Label, btnPrimary, inputClassWithError } from '../components/ui'

function EmailStep({ onRequested }: { onRequested: (email: string) => void }) {
  const [email, setEmail] = useState('')
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fieldError = submitAttempted && !email.trim() ? t('validation.required') : null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    setError(null)
    if (!email.trim()) return

    setIsSubmitting(true)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.requestPasswordReset(email)
      } else {
        await mockAuthApi.requestPasswordReset(email)
      }
      onRequested(email)
    } catch (err) {
      // Errors here (besides "user not found", swallowed below since this
      // flow must not reveal whether an email is registered) still surface —
      // e.g. a genuinely down network — rather than silently pretending
      // success.
      if (err instanceof Error && err.name === 'UserNotFoundException') {
        onRequested(email)
        return
      }
      setError(resolveAuthError(err, 'forgot.resetFailed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-xs text-hidra-text-muted">{t('forgot.intro')}</p>

      <div>
        <Label htmlFor="reset-email">{t('login.email')}</Label>
        <div className="relative">
          <Mail
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="reset-email"
            type="email"
            autoComplete="email"
            maxLength={MAX_INPUT_LENGTH}
            autoFocus
            className={clsx(inputClassWithError(Boolean(fieldError)), 'pl-9')}
            placeholder={t('login.emailPlaceholder')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <ErrorText>{fieldError ?? error}</ErrorText>
      </div>

      <button type="submit" disabled={isSubmitting} className={clsx(btnPrimary, 'w-full')}>
        {isSubmitting ? t('forgot.submitting') : t('forgot.submit')}
      </button>

      <p className="text-center text-xs text-hidra-text-muted">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-medium text-hidra-text-dim hover:text-hidra-green"
        >
          <ArrowLeft size={12} />
          {t('forgot.backToLogin')}
        </Link>
      </p>
    </form>
  )
}

function ResetStep({ email }: { email: string }) {
  const navigate = useNavigate()

  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resent, setResent] = useState(false)

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (code.trim().length !== 6) e.code = t('validation.required')
    if (!newPassword) e.newPassword = t('validation.required')
    else if (!isPasswordValid(newPassword)) e.newPassword = t('validation.passwordRequirements')
    if (!confirmPassword) e.confirmPassword = t('validation.required')
    else if (confirmPassword !== newPassword) e.confirmPassword = t('validation.passwordMismatch')
    return e
  }, [code, newPassword, confirmPassword])

  const showError = (field: string) => submitAttempted && errors[field]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    setError(null)
    if (Object.keys(errors).length > 0) return

    setIsSubmitting(true)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.confirmPasswordReset(email, code, newPassword)
      } else {
        await mockAuthApi.confirmPasswordReset(email, code, newPassword)
      }
      navigate('/login', { replace: true, state: { passwordReset: true, email } })
    } catch (err) {
      setError(resolveAuthError(err, 'forgot.resetFailed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResend = async () => {
    setError(null)
    setResent(false)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.requestPasswordReset(email)
      } else {
        await mockAuthApi.requestPasswordReset(email)
      }
      setResent(true)
    } catch (err) {
      setError(resolveAuthError(err, 'forgot.resetFailed'))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" onChange={() => setError(null)}>
      <p className="text-xs text-hidra-text-muted">{t('forgot.resetHint', { email })}</p>

      {resent && (
        <div className="flex items-center gap-2 rounded-md border border-hidra-green-dim/40 bg-hidra-green-bg px-3 py-2 text-xs text-hidra-green">
          <CircleCheck size={14} className="shrink-0" />
          <span>{t('signup.codeResent')}</span>
        </div>
      )}

      <div>
        <Label htmlFor="reset-code">{t('forgot.resetCode')}</Label>
        <div className="relative">
          <KeyRound
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="reset-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={6}
            className={clsx(inputClassWithError(Boolean(showError('code'))), 'pl-9 font-mono tracking-widest')}
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          />
        </div>
        <ErrorText>{showError('code')}</ErrorText>
      </div>

      <div>
        <Label htmlFor="new-password">{t('forgot.newPassword')}</Label>
        <HoverCard open={passwordFocused} onOpenChange={() => {}}>
          <HoverCardTrigger asChild>
            <div
              className="relative"
              onFocus={() => setPasswordFocused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setPasswordFocused(false)
              }}
            >
              <Lock
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
              />
              <input
                id="new-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                maxLength={MAX_INPUT_LENGTH}
                className={clsx(inputClassWithError(Boolean(showError('newPassword'))), 'pl-9 pr-9')}
                placeholder={t('signup.passwordPlaceholder')}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-hidra-text-muted hover:text-hidra-text-dim"
                aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </HoverCardTrigger>
          <HoverCardContent>
            <PasswordRequirementsList password={newPassword} />
          </HoverCardContent>
        </HoverCard>
        <ErrorText>{showError('newPassword')}</ErrorText>
      </div>

      <div>
        <Label htmlFor="confirm-new-password">{t('signup.confirmPassword')}</Label>
        <div className="relative">
          <Lock
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="confirm-new-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            maxLength={MAX_INPUT_LENGTH}
            className={clsx(inputClassWithError(Boolean(showError('confirmPassword'))), 'pl-9 pr-9')}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <ErrorText>{showError('confirmPassword')}</ErrorText>
      </div>

      <ErrorText>{error}</ErrorText>

      <button type="submit" disabled={isSubmitting} className={clsx(btnPrimary, 'w-full')}>
        {isSubmitting ? t('forgot.resetSubmitting') : t('forgot.resetSubmit')}
      </button>

      <button
        type="button"
        onClick={handleResend}
        className="w-full text-center text-xs font-medium text-hidra-text-dim hover:text-hidra-text"
      >
        {t('signup.resendCode')}
      </button>
    </form>
  )
}

export function ForgotPasswordPage() {
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  return (
    <AuthShell title={pendingEmail ? t('forgot.resetTitle') : t('forgot.title')}>
      {pendingEmail ? <ResetStep email={pendingEmail} /> : <EmailStep onRequested={setPendingEmail} />}
    </AuthShell>
  )
}
