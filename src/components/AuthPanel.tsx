import clsx from 'clsx'
import type { AuthConfig, AuthType } from '../api/types'
import { t, type TranslationKey } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { Label, inputClass } from './ui'
import { Toggle } from './Toggle'

const AUTH_TYPES: AuthType[] = ['none', 'bearer', 'basic', 'apiKey', 'awsIam']

const AUTH_TYPE_LABELS: Record<AuthType, TranslationKey> = {
  none: 'setup.auth.type.none',
  bearer: 'setup.auth.type.bearer',
  basic: 'setup.auth.type.basic',
  apiKey: 'setup.auth.type.apiKey',
  awsIam: 'setup.auth.type.awsIam',
}

interface AuthPanelProps {
  auth: AuthConfig
  onChange: (auth: AuthConfig) => void
}

export function AuthPanel({ auth, onChange }: AuthPanelProps) {
  const setType = (type: AuthType) => onChange({ ...auth, type })
  const setBasic = (patch: Partial<AuthConfig['basic']>) =>
    onChange({ ...auth, basic: { ...auth.basic, ...patch } })
  const setBearer = (patch: Partial<AuthConfig['bearer']>) =>
    onChange({ ...auth, bearer: { ...auth.bearer, ...patch } })
  const setApiKey = (patch: Partial<AuthConfig['apiKey']>) =>
    onChange({ ...auth, apiKey: { ...auth.apiKey, ...patch } })
  const setAwsIam = (patch: Partial<AuthConfig['awsIam']>) =>
    onChange({ ...auth, awsIam: { ...auth.awsIam, ...patch } })

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="authType">{t('setup.auth.type')}</Label>
        <select
          id="authType"
          className={inputClass}
          value={auth.type}
          onChange={(e) => setType(e.target.value as AuthType)}
        >
          {AUTH_TYPES.map((type) => (
            <option key={type} value={type}>
              {t(AUTH_TYPE_LABELS[type])}
            </option>
          ))}
        </select>
      </div>

      {auth.type === 'none' && (
        <p className="text-xs text-hidra-text-muted">{t('setup.auth.noneDescription')}</p>
      )}

      {auth.type === 'basic' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="authUsername">{t('setup.auth.username')}</Label>
            <input
              id="authUsername"
              className={inputClass}
              maxLength={MAX_INPUT_LENGTH}
              value={auth.basic.username}
              onChange={(e) => setBasic({ username: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="authPassword">{t('setup.auth.password')}</Label>
            <input
              id="authPassword"
              type="password"
              className={inputClass}
              maxLength={MAX_INPUT_LENGTH}
              value={auth.basic.password}
              onChange={(e) => setBasic({ password: e.target.value })}
            />
          </div>
        </div>
      )}

      {auth.type === 'bearer' && (
        <div>
          <Label htmlFor="authToken">{t('setup.auth.token')}</Label>
          <input
            id="authToken"
            className={clsx(inputClass, 'font-mono')}
            maxLength={MAX_INPUT_LENGTH}
            placeholder="eyJhbGciOiJIUzI1NiIs..."
            value={auth.bearer.token}
            onChange={(e) => setBearer({ token: e.target.value })}
          />
        </div>
      )}

      {auth.type === 'apiKey' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="authApiKeyName">{t('setup.auth.keyName')}</Label>
              <input
                id="authApiKeyName"
                className={inputClass}
                maxLength={MAX_INPUT_LENGTH}
                placeholder="X-API-Key"
                value={auth.apiKey.key}
                onChange={(e) => setApiKey({ key: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="authApiKeyValue">{t('setup.auth.keyValue')}</Label>
              <input
                id="authApiKeyValue"
                className={inputClass}
                maxLength={MAX_INPUT_LENGTH}
                value={auth.apiKey.value}
                onChange={(e) => setApiKey({ value: e.target.value })}
              />
            </div>
          </div>
          <div>
            <Label>{t('setup.auth.addTo')}</Label>
            <Toggle<'header' | 'query'>
              value={auth.apiKey.addTo}
              onChange={(addTo) => setApiKey({ addTo })}
              options={[
                { value: 'header', label: t('setup.auth.addTo.header') },
                { value: 'query', label: t('setup.auth.addTo.query') },
              ]}
            />
          </div>
        </div>
      )}

      {auth.type === 'awsIam' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="awsAccessKeyId">{t('setup.auth.accessKeyId')}</Label>
            <input
              id="awsAccessKeyId"
              className={clsx(inputClass, 'font-mono')}
              maxLength={MAX_INPUT_LENGTH}
              value={auth.awsIam.accessKeyId}
              onChange={(e) => setAwsIam({ accessKeyId: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="awsSecretAccessKey">{t('setup.auth.secretAccessKey')}</Label>
            <input
              id="awsSecretAccessKey"
              type="password"
              className={clsx(inputClass, 'font-mono')}
              maxLength={MAX_INPUT_LENGTH}
              value={auth.awsIam.secretAccessKey}
              onChange={(e) => setAwsIam({ secretAccessKey: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="awsRegion">{t('setup.auth.region')}</Label>
            <input
              id="awsRegion"
              className={inputClass}
              maxLength={MAX_INPUT_LENGTH}
              placeholder="us-east-1"
              value={auth.awsIam.region}
              onChange={(e) => setAwsIam({ region: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="awsService">{t('setup.auth.service')}</Label>
            <input
              id="awsService"
              className={inputClass}
              maxLength={MAX_INPUT_LENGTH}
              placeholder="execute-api"
              value={auth.awsIam.service}
              onChange={(e) => setAwsIam({ service: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="awsSessionToken">
              {t('setup.auth.sessionToken')}{' '}
              <span className="text-hidra-text-muted">({t('setup.auth.optional')})</span>
            </Label>
            <input
              id="awsSessionToken"
              className={clsx(inputClass, 'font-mono')}
              maxLength={MAX_INPUT_LENGTH}
              value={auth.awsIam.sessionToken}
              onChange={(e) => setAwsIam({ sessionToken: e.target.value })}
            />
          </div>
        </div>
      )}
    </div>
  )
}
