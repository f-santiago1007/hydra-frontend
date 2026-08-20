import { useEffect, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CircleCheck, Eye, EyeOff, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react'
import clsx from 'clsx'
import { t } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { useAuthStore } from '../store/authStore'
import { AuthShell } from '../components/AuthShell'
import { ErrorText, Label, btnPrimary, inputClass, inputClassWithError } from '../components/ui'

/** Signing in always lands here, regardless of the route that was open. */
const POST_LOGIN_ROUTE = '/'

interface LocationState {
  registered?: boolean
  passwordReset?: boolean
  email?: string
}

function CredentialsStep() {
  const login = useAuthStore((s) => s.login)
  const error = useAuthStore((s) => s.error)
  const clearError = useAuthStore((s) => s.clearError)
  // Stays true through the outgoing view transition, so the button keeps its
  // pending label instead of snapping back to the idle one in the frozen snapshot.
  const isLeaving = useAuthStore((s) => s.isSubmitting || s.status === 'authenticated')
  const location = useLocation()
  const locationState = location.state as LocationState | null

  const [email, setEmail] = useState(locationState?.email ?? '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const fieldError = submitAttempted && (!email.trim() || !password) ? t('validation.required') : null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    if (!email.trim() || !password) return
    await login(email, password, rememberMe)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" onChange={clearError}>
      {(locationState?.registered || locationState?.passwordReset) && (
        <div className="flex items-center gap-2 rounded-md border border-hidra-green-dim/40 bg-hidra-green-bg px-3 py-2 text-xs text-hidra-green">
          <CircleCheck size={14} className="shrink-0" />
          <span>{t(locationState.registered ? 'login.registered' : 'login.passwordReset')}</span>
        </div>
      )}

      <div>
        <Label htmlFor="email">{t('login.email')}</Label>
        <div className="relative">
          <Mail
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="email"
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
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <Label htmlFor="password">{t('login.password')}</Label>
          <Link
            to="/esqueci-senha"
            tabIndex={-1}
            className="text-xs font-medium text-hidra-text-dim hover:text-hidra-green"
          >
            {t('login.forgot')}
          </Link>
        </div>
        <div className="relative">
          <Lock
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            maxLength={MAX_INPUT_LENGTH}
            className={clsx(inputClassWithError(Boolean(fieldError)), 'pl-9 pr-9')}
            placeholder="••••••••"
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
        <ErrorText>{fieldError}</ErrorText>
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-hidra-text-dim">
        <input
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="h-3.5 w-3.5 rounded border-hidra-border bg-hidra-panel-alt accent-hidra-green"
        />
        {t('login.rememberMe')}
      </label>

      <ErrorText>{error}</ErrorText>

      <button
        type="submit"
        disabled={isLeaving}
        className={clsx(btnPrimary, 'w-full')}
      >
        {isLeaving ? t('login.submitting') : t('login.submit')}
      </button>

      <p className="text-center text-xs text-hidra-text-muted">
        {t('login.noAccount')}{' '}
        <Link to="/cadastro" className="font-medium text-hidra-text-dim hover:text-hidra-green">
          {t('login.createAccount')}
        </Link>
      </p>

      <p className="text-center text-xs text-hidra-text-muted">
        {t('login.demoCredentials')}{' '}
        <span className="font-mono text-hidra-text-dim">admin@hidra.io</span> /{' '}
        <span className="font-mono text-hidra-text-dim">hidra123</span>
      </p>
    </form>
  )
}

function MfaStep() {
  const verifyMfa = useAuthStore((s) => s.verifyMfa)
  const cancelMfa = useAuthStore((s) => s.cancelMfa)
  const error = useAuthStore((s) => s.error)
  const mfaStep = useAuthStore((s) => s.mfaStep)
  const isLeaving = useAuthStore((s) => s.isSubmitting || s.status === 'authenticated')

  const [code, setCode] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (code.trim().length !== 6) return
    await verifyMfa(code)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2 rounded-md border border-hidra-green-dim/40 bg-hidra-green-bg px-3 py-2 text-xs text-hidra-green">
        <ShieldCheck size={14} className="shrink-0" />
        <span>{t(mfaStep === 'sms' ? 'login.mfaHintSms' : 'login.mfaHint')}</span>
      </div>

      <div>
        <Label htmlFor="mfa-code">{t('login.mfaCode')}</Label>
        <div className="relative">
          <KeyRound
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-hidra-text-muted"
          />
          <input
            id="mfa-code"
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
        disabled={isLeaving || code.trim().length !== 6}
        className={clsx(btnPrimary, 'w-full')}
      >
        {isLeaving ? t('login.mfaSubmitting') : t('login.mfaSubmit')}
      </button>

      <button
        type="button"
        onClick={cancelMfa}
        className="w-full text-center text-xs font-medium text-hidra-text-dim hover:text-hidra-text"
      >
        {t('login.useAnotherAccount')}
      </button>
    </form>
  )
}

export function LoginPage() {
  const status = useAuthStore((s) => s.status)
  const mfaStep = useAuthStore((s) => s.mfaStep)
  const navigate = useNavigate()
  const hadSessionOnMount = useRef(status === 'authenticated')

  useEffect(() => {
    if (status !== 'authenticated') return

    // Always the home screen. Signing in deliberately does not resume whatever
    // route was open before — a stale URL restored by the browser would
    // otherwise decide where a fresh session lands.
    const go = () => navigate(POST_LOGIN_ROUTE, { replace: true })

    // Bounce straight through when the session already existed at mount (a
    // persisted login, or typing /login while signed in): no auth screen was
    // ever on show, so there is nothing to dissolve from — and animating here
    // races the fresh mount and gets the transition skipped anyway.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (hadSessionOnMount.current || reduced || typeof document.startViewTransition !== 'function') {
      go()
      return
    }

    // Dissolve the auth screen into the app shell instead of cutting to it.
    // React Router only wires its own `viewTransition` option through the data
    // router (`<RouterProvider>`), and this app mounts the plain
    // `<BrowserRouter>`, so the API is driven here directly. `flushSync` is
    // required: startViewTransition snapshots the new DOM as soon as its
    // callback returns, and React would otherwise defer the route swap past
    // that point, leaving the transition with nothing to animate to.
    //
    // The form is also deliberately left mounted until this runs — the old
    // `<Navigate>` unmounted it a render earlier, which would hand the
    // transition an already-blank outgoing snapshot.
    const transition = document.startViewTransition(() => flushSync(go))
    // A transition can still be skipped (hidden tab, interrupting navigation);
    // `ready` then rejects with AbortError, which is expected and must not
    // surface as an unhandled rejection.
    transition.ready.catch(() => {})
  }, [status, navigate])

  return (
    <AuthShell glow title={mfaStep ? t('login.mfaTitle') : t('login.title')}>
      {mfaStep ? <MfaStep /> : <CredentialsStep />}
    </AuthShell>
  )
}
