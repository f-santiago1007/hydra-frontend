import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react'
import clsx from 'clsx'
import { mockAuthApi } from '../api/mockAuthApi'
import { t } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { AuthShell } from '../components/AuthShell'
import { ErrorText, Label, btnPrimary, inputClassWithError } from '../components/ui'

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function SignupPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = t('validation.required')
    if (!email.trim()) e.email = t('validation.required')
    else if (!isValidEmail(email)) e.email = t('validation.invalidEmail')
    if (!password) e.password = t('validation.required')
    else if (password.length < 8) e.password = t('validation.minPassword')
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
      await mockAuthApi.register(name, email, password)
      navigate('/login', { replace: true, state: { registered: true, email } })
    } catch (err) {
      setError(err instanceof Error ? err.message : t('signup.failed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell title={t('signup.title')}>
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
          <div className="relative">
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

        <button
          type="submit"
          disabled={isSubmitting}
          className={clsx(btnPrimary, 'w-full')}
        >
          {isSubmitting ? t('signup.submitting') : t('signup.submit')}
        </button>

        <p className="text-center text-xs text-hidra-text-muted">
          {t('signup.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-hidra-text-dim hover:text-hidra-green">
            {t('signup.signIn')}
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
