import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, MailCheck } from 'lucide-react'
import clsx from 'clsx'
import { mockAuthApi } from '../api/mockAuthApi'
import { t } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { AuthShell } from '../components/AuthShell'
import { ErrorText, Label, btnPrimary, inputClassWithError } from '../components/ui'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const fieldError = submitAttempted && !email.trim() ? t('validation.required') : null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    if (!email.trim()) return

    setIsSubmitting(true)
    await mockAuthApi.requestPasswordReset(email)
    setIsSubmitting(false)
    setSent(true)
  }

  if (sent) {
    return (
      <AuthShell title={t('forgot.sentTitle')}>
        <div className="space-y-4 text-center">
          <MailCheck size={32} className="mx-auto text-hidra-green" />
          <p className="text-sm text-hidra-text-dim">{t('forgot.sent', { email })}</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-hidra-text-dim hover:text-hidra-green"
          >
            <ArrowLeft size={14} />
            {t('forgot.backToLogin')}
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title={t('forgot.title')}>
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
          <ErrorText>{fieldError}</ErrorText>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={clsx(btnPrimary, 'w-full')}
        >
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
    </AuthShell>
  )
}
