import { ShieldCheck, User } from 'lucide-react'
import clsx from 'clsx'
import { t } from '../i18n'
import { MFA_ENABLED, useAuthStore } from '../store/authStore'
import { Card, CardHeader, Label, inputClass } from '../components/ui'

export function SettingsPage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold text-hidra-text">
          <User className="text-hidra-green" size={22} />
          {t('settings.title')}
        </h1>
        <p className="mt-1 text-sm text-hidra-text-dim">{t('settings.subtitle')}</p>
      </div>

      <Card>
        <CardHeader
          title={t('settings.profile.title')}
          subtitle={t('settings.profile.subtitle')}
          icon={<User size={16} />}
        />
        <div className="space-y-4 p-5">
          <div>
            <Label htmlFor="settings-name">{t('signup.name')}</Label>
            <input id="settings-name" className={inputClass} value={user?.name ?? ''} disabled readOnly />
          </div>
          <div>
            <Label htmlFor="settings-email">{t('login.email')}</Label>
            <input id="settings-email" className={inputClass} value={user?.email ?? ''} disabled readOnly />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title={t('settings.security.title')}
          subtitle={t('settings.security.subtitle')}
          icon={<ShieldCheck size={16} />}
        />
        <div className="p-5">
          <div className="flex items-center justify-between rounded-md border border-hidra-border bg-hidra-panel-alt px-4 py-3">
            <div>
              <p className="text-sm font-medium text-hidra-text">{t('settings.mfa.label')}</p>
              <p className="text-xs text-hidra-text-muted">
                {MFA_ENABLED ? t('settings.mfa.enabled') : t('settings.mfa.disabled')}
              </p>
            </div>
            <span
              className={clsx(
                'shrink-0 rounded-full px-2.5 py-1 text-xs font-medium',
                MFA_ENABLED
                  ? 'bg-hidra-green-bg text-hidra-green'
                  : 'border border-hidra-border text-hidra-text-muted',
              )}
            >
              {MFA_ENABLED ? t('settings.mfa.active') : t('settings.mfa.inactive')}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}
