import { Circle, CircleCheck } from 'lucide-react'
import clsx from 'clsx'
import { t, type TranslationKey } from '../i18n'

interface PasswordRequirement {
  key: string
  labelKey: TranslationKey
  test: (password: string) => boolean
}

const REQUIREMENTS: PasswordRequirement[] = [
  { key: 'minLength', labelKey: 'passwordRequirements.minLength', test: (p) => p.length >= 8 },
  { key: 'lowercase', labelKey: 'passwordRequirements.lowercase', test: (p) => /[a-z]/.test(p) },
  { key: 'uppercase', labelKey: 'passwordRequirements.uppercase', test: (p) => /[A-Z]/.test(p) },
  { key: 'number', labelKey: 'passwordRequirements.number', test: (p) => /[0-9]/.test(p) },
  { key: 'specialChar', labelKey: 'passwordRequirements.specialChar', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

export function isPasswordValid(password: string): boolean {
  return REQUIREMENTS.every((req) => req.test(password))
}

/** Live checklist for a new-password field; each item turns green as it's satisfied. */
export function PasswordRequirementsList({ password }: { password: string }) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium text-hidra-text-dim">{t('passwordRequirements.title')}</p>
      <ul className="space-y-1.5">
        {REQUIREMENTS.map((req) => {
          const met = req.test(password)
          return (
            <li
              key={req.key}
              className={clsx(
                'flex items-center gap-1.5 text-xs transition-colors',
                met ? 'text-hidra-green' : 'text-hidra-text-muted',
              )}
            >
              {met ? (
                <CircleCheck size={13} className="shrink-0" />
              ) : (
                <Circle size={13} className="shrink-0" />
              )}
              {t(req.labelKey)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
