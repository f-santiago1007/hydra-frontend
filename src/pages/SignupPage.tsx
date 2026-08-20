import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CircleCheck, Eye, EyeOff, KeyRound, Lock, Mail, User } from 'lucide-react'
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
import { ErrorText, Label, btnPrimary, inputClass, inputClassWithError } from '../components/ui'

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function DetailsStep({ onRegistered }: { onRegistered: (email: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = t('validation.required')
    if (!email.trim()) e.email = t('validation.required')
    else if (!isValidEmail(email)) e.email = t('validation.invalidEmail')
    if (!password) e.password = t('validation.required')
    else if (!isPasswordValid(password)) e.password = t('validation.passwordRequirements')
    if (!confirmPassword) e.confirmPassword = t('validation.required')
    else if (confirmPassword !== password) e.confirmPassword = t('validation.passwordMismatch')
    return e
  }, [name, email, password, confirmPassword])

  const showError = (field: string) => submitAttempted && errors[field]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    setError(null)
    if (Object.keys(errors).length > 0) return

    setIsSubmitting(true)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.register(name, email, password)
      } else {
        await mockAuthApi.register(name, email, password)
      }
      onRegistered(email)
    } catch (err) {
      setError(resolveAuthError(err, 'signup.failed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" onChange={() => setError(null)}>
      <div>
        <Label htmlFor="name">{t('signup.name')}</Label>
        <div className="relative">
          <User
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="name"
            autoComplete="name"
            maxLength={MAX_INPUT_LENGTH}
            autoFocus
            className={clsx(inputClassWithError(Boolean(showError('name'))), 'pl-9')}
            placeholder={t('signup.namePlaceholder')}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <ErrorText>{showError('name')}</ErrorText>
      </div>

      <div>
        <Label htmlFor="signup-email">{t('login.email')}</Label>
        <div className="relative">
          <Mail
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            maxLength={MAX_INPUT_LENGTH}
            className={clsx(inputClassWithError(Boolean(showError('email'))), 'pl-9')}
            placeholder={t('login.emailPlaceholder')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <ErrorText>{showError('email')}</ErrorText>
      </div>

      <div>
        <Label htmlFor="signup-password">{t('login.password')}</Label>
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
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                maxLength={MAX_INPUT_LENGTH}
                className={clsx(inputClassWithError(Boolean(showError('password'))), 'pl-9 pr-9')}
                placeholder={t('signup.passwordPlaceholder')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <PasswordRequirementsList password={password} />
          </HoverCardContent>
        </HoverCard>
        <ErrorText>{showError('password')}</ErrorText>
      </div>

      <div>
        <Label htmlFor="confirm-password">{t('signup.confirmPassword')}</Label>
        <div className="relative">
          <Lock
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="confirm-password"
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
        {isSubmitting ? t('signup.submitting') : t('signup.submit')}
      </button>

      <p className="text-center text-xs text-hidra-text-muted">
        {t('signup.hasAccount')}{' '}
        <Link to="/login" className="font-medium text-hidra-text-dim hover:text-hidra-green">
          {t('signup.signIn')}
        </Link>
      </p>
    </form>
  )
}

function ConfirmSignupStep({ email }: { email: string }) {
  const navigate = useNavigate()

  const [code, setCode] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resent, setResent] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (code.trim().length !== 6) return

    setIsSubmitting(true)
    setError(null)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.confirmSignUp(email, code)
      } else {
        await mockAuthApi.confirmSignUp(email, code)
      }
      navigate('/login', { replace: true, state: { registered: true, email } })
    } catch (err) {
      setError(resolveAuthError(err, 'signup.failed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResend = async () => {
    setError(null)
    setResent(false)
    try {
      if (AUTH_BACKEND === 'cognito') {
        await cognitoAuthApi.resendSignUpCode(email)
      } else {
        await mockAuthApi.resendSignUpCode(email)
      }
      setResent(true)
    } catch (err) {
      setError(resolveAuthError(err, 'signup.failed'))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" onChange={() => setError(null)}>
      <p className="text-xs text-hidra-text-muted">{t('signup.confirmHint', { email })}</p>

      {resent && (
        <div className="flex items-center gap-2 rounded-md border border-hidra-green-dim/40 bg-hidra-green-bg px-3 py-2 text-xs text-hidra-green">
          <CircleCheck size={14} className="shrink-0" />
          <span>{t('signup.codeResent')}</span>
        </div>
      )}

      <div>
        <Label htmlFor="confirm-code">{t('signup.confirmCode')}</Label>
        <div className="relative">
          <KeyRound
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="confirm-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={6}
            className={clsx(inputClass, 'pl-9 text-center font-mono text-lg tracking-[0.5em]')}
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          />
        </div>
        <ErrorText>{error}</ErrorText>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || code.trim().length !== 6}
        className={clsx(btnPrimary, 'w-full')}
      >
        {isSubmitting ? t('signup.confirmSubmitting') : t('signup.confirmSubmit')}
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

export function SignupPage() {
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  return (
    <AuthShell title={pendingEmail ? t('signup.confirmTitle') : t('signup.title')}>
      {pendingEmail ? (
        <ConfirmSignupStep email={pendingEmail} />
      ) : (
        <DetailsStep onRegistered={setPendingEmail} />
      )}
    </AuthShell>
  )
}
