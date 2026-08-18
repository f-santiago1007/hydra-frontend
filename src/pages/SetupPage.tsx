import { useMemo, useState, type CSSProperties, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Braces, Crosshair, KeyRound, ListFilter, Rocket, Rows3, Target } from 'lucide-react'
import clsx from 'clsx'
import { locale, t } from '../i18n'
import { hasControlChars, isValidHeaderName } from '../constants'
import { MAX_INPUT_LENGTH } from '../constants'
import { useTestStore } from '../store/testStore'
import type { HttpMethod, LoadType } from '../api/types'
import { AuthPanel } from '../components/AuthPanel'
import { HeaderList } from '../components/HeaderList'
import { QueryParamList } from '../components/QueryParamList'
import { Tabs, type TabDef } from '../components/Tabs'
import { Toggle } from '../components/Toggle'
import { UrlPreview } from '../components/UrlPreview'
import { Card, ErrorText, Label, btnPrimary, inputClass, inputClassWithError } from '../components/ui'

const METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'DELETE']

type MainTab = 'target' | 'load'
type TargetTab = 'params' | 'auth' | 'headers' | 'body'

/** The card's tab content fills whatever space is left in the viewport and scrolls internally, so the page itself never grows. */
const PANEL_CLASS = 'min-h-0 flex-1 overflow-y-auto p-5'

const VUS_MIN = 1
const VUS_MAX = 10_000

function isValidUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function SetupPage() {
  const navigate = useNavigate()
  const config = useTestStore((s) => s.config)
  const setConfig = useTestStore((s) => s.setConfig)
  const launchTest = useTestStore((s) => s.launchTest)
  const isLaunching = useTestStore((s) => s.isLaunching)

  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [mainTab, setMainTab] = useState<MainTab>('target')
  const [activeTab, setActiveTab] = useState<TargetTab>('params')

  const bodyJsonError = useMemo(() => {
    if (!config.body.trim()) return null
    try {
      JSON.parse(config.body)
      return null
    } catch {
      return t('setup.error.invalidJson')
    }
  }, [config.body])

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (!config.targetUrl.trim()) {
      e.targetUrl = t('setup.error.urlRequired')
    } else if (!isValidUrl(config.targetUrl)) {
      e.targetUrl = t('setup.error.urlInvalid')
    }
    if (!Number.isFinite(config.vus) || config.vus < VUS_MIN) {
      e.vus = t('setup.error.vusMin')
    } else if (config.vus > VUS_MAX) {
      e.vus = t('setup.error.vusMax')
    }
    if (!Number.isFinite(config.duration) || config.duration <= 0) {
      e.duration = t('setup.error.duration')
    }
    if (bodyJsonError) {
      e.body = bodyJsonError
    }
    // Header injection: a CR/LF smuggled into a name or value would let the
    // request be split and extra headers forged downstream.
    const named = config.headers.filter((h) => h.key.trim() !== '')
    if (named.some((h) => !isValidHeaderName(h.key.trim()))) {
      e.headers = t('setup.error.headerName')
    } else if (named.some((h) => hasControlChars(h.value))) {
      e.headers = t('setup.error.headerValue')
    }
    return e
  }, [config, bodyJsonError])

  const showError = (field: string) => (touched[field] || submitAttempted) && errors[field]

  // Drives the filled portion of the slider track (see `.range-slider` in index.css)
  const vusProgress = useMemo(() => {
    const clamped = Math.min(Math.max(config.vus || VUS_MIN, VUS_MIN), VUS_MAX)
    return ((clamped - VUS_MIN) / (VUS_MAX - VUS_MIN)) * 100
  }, [config.vus])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    if (Object.keys(errors).length > 0) {
      if (errors.targetUrl || errors.headers || errors.body) {
        setMainTab('target')
        if (errors.headers) setActiveTab('headers')
        else if (errors.body) setActiveTab('body')
      } else if (errors.vus || errors.duration) {
        setMainTab('load')
      }
      return
    }
    const testId = await launchTest()
    if (testId) navigate('/dashboard')
  }

  const formatBody = () => {
    try {
      setConfig({ body: JSON.stringify(JSON.parse(config.body), null, 2) })
    } catch {
      // leave as-is if invalid
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-6">
      <div className="shrink-0">
        <h1 className="flex items-center gap-2 text-xl font-bold text-hidra-text">
          <Crosshair className="text-hidra-green" size={22} />
          {t('setup.title')}
        </h1>
        <p className="mt-1 text-sm text-hidra-text-dim">{t('setup.subtitle')}</p>
      </div>

      <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <Tabs<MainTab>
          variant="solid"
          value={mainTab}
          onChange={setMainTab}
          tabs={
            [
              {
                value: 'target',
                label: t('setup.target.title'),
                icon: <Target size={16} />,
                hasError: Boolean(showError('targetUrl') || showError('headers') || showError('body')),
              },
              {
                value: 'load',
                label: t('setup.load.title'),
                icon: <Rocket size={16} />,
                hasError: Boolean(showError('vus') || showError('duration')),
              },
            ] satisfies TabDef<MainTab>[]
          }
        />
        {mainTab === 'target' && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="shrink-0 space-y-4 border-b border-hidra-border-soft p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
                <div>
                  <Label htmlFor="targetUrl">{t('setup.targetUrl')}</Label>
                  <input
                    id="targetUrl"
                    maxLength={MAX_INPUT_LENGTH}
                    className={inputClassWithError(Boolean(showError('targetUrl')))}
                    placeholder="https://api.example.com/checkout"
                    value={config.targetUrl}
                    onChange={(e) => setConfig({ targetUrl: e.target.value })}
                    onBlur={() => setTouched((prev) => ({ ...prev, targetUrl: true }))}
                  />
                  <ErrorText>{showError('targetUrl')}</ErrorText>
                </div>
                <div>
                  <Label htmlFor="method">{t('setup.httpMethod')}</Label>
                  <select
                    id="method"
                    className={inputClass}
                    value={config.method}
                    onChange={(e) => setConfig({ method: e.target.value as HttpMethod })}
                  >
                    {METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <UrlPreview targetUrl={config.targetUrl} queryParams={config.queryParams} />
            </div>

            <Tabs<TargetTab>
              value={activeTab}
              onChange={setActiveTab}
              tabs={
                [
                  { value: 'params', label: t('setup.tabs.params'), icon: <ListFilter size={14} /> },
                  { value: 'auth', label: t('setup.tabs.auth'), icon: <KeyRound size={14} /> },
                  {
                    value: 'headers',
                    label: t('setup.tabs.headers'),
                    icon: <Rows3 size={14} />,
                    hasError: Boolean(showError('headers')),
                  },
                  {
                    value: 'body',
                    label: t('setup.tabs.body'),
                    icon: <Braces size={14} />,
                    hasError: Boolean(showError('body')),
                  },
                ] satisfies TabDef<TargetTab>[]
              }
            />

            <div className={PANEL_CLASS}>
              {activeTab === 'params' && (
                <div>
                  <Label>{t('setup.queryParams')}</Label>
                  <QueryParamList
                    params={config.queryParams}
                    onChange={(queryParams) => setConfig({ queryParams })}
                  />
                </div>
              )}

              {activeTab === 'auth' && (
                <AuthPanel auth={config.auth} onChange={(auth) => setConfig({ auth })} />
              )}

              {activeTab === 'headers' && (
                <div>
                  <Label>{t('setup.customHeaders')}</Label>
                  <HeaderList headers={config.headers} onChange={(headers) => setConfig({ headers })} />
                  <ErrorText>{showError('headers')}</ErrorText>
                </div>
              )}

              {activeTab === 'body' && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <Label>
                      <span className="inline-flex items-center gap-1.5">
                        <Braces size={12} /> {t('setup.requestBody')}
                      </span>
                    </Label>
                    <button
                      type="button"
                      onClick={formatBody}
                      disabled={!!bodyJsonError || !config.body.trim()}
                      className="text-xs font-medium text-hidra-text-dim hover:text-hidra-green disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {t('setup.formatJson')}
                    </button>
                  </div>
                  <textarea
                    rows={8}
                    spellCheck={false}
                    maxLength={MAX_INPUT_LENGTH}
                    className={clsx(
                      inputClassWithError(Boolean(showError('body'))),
                      'font-mono text-xs leading-relaxed',
                    )}
                    placeholder={'{\n  "email": "user@example.com"\n}'}
                    value={config.body}
                    onChange={(e) => setConfig({ body: e.target.value })}
                    onBlur={() => setTouched((prev) => ({ ...prev, body: true }))}
                  />
                  <ErrorText>{showError('body')}</ErrorText>
                </div>
              )}
            </div>
          </div>
        )}

        {mainTab === 'load' && (
          <div className={clsx(PANEL_CLASS, 'space-y-5')}>
            <div>
              <Label>{t('setup.loadType')}</Label>
              <Toggle<LoadType>
                value={config.type}
                onChange={(type) => setConfig({ type })}
                options={[
                  {
                    value: 'API',
                    label: t('setup.loadType.api'),
                    description: t('setup.loadType.apiDescription'),
                  },
                  {
                    value: 'BROWSER',
                    label: t('setup.loadType.browser'),
                    description: t('setup.loadType.browserDescription'),
                  },
                ]}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <Label htmlFor="vus">{t('setup.vus')}</Label>
                <span className="rounded-md border border-hidra-green-dim/40 bg-hidra-green-bg px-2 py-0.5 font-mono text-xs font-bold text-hidra-green">
                  {config.vus.toLocaleString(locale)}
                </span>
              </div>
              <input
                id="vus-slider"
                aria-label={t('setup.vusSlider')}
                type="range"
                min={VUS_MIN}
                max={VUS_MAX}
                step={1}
                value={config.vus}
                onChange={(e) => setConfig({ vus: Number(e.target.value) })}
                className="range-slider"
                style={{ '--range-progress': `${vusProgress}%` } as CSSProperties}
              />
              <div className="flex items-center justify-between font-mono text-[0.65rem] text-hidra-text-muted">
                <span>{VUS_MIN}</span>
                <span>{VUS_MAX.toLocaleString()}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <input
                  id="vus"
                  type="number"
                  min={VUS_MIN}
                  max={VUS_MAX}
                  className={clsx(inputClassWithError(Boolean(showError('vus'))), 'w-32! font-mono')}
                  value={config.vus}
                  onChange={(e) => setConfig({ vus: Number(e.target.value) })}
                  onBlur={() => setTouched((prev) => ({ ...prev, vus: true }))}
                />
                <span className="text-xs text-hidra-text-muted">{t('setup.vusUnit')}</span>
              </div>
              <ErrorText>{showError('vus')}</ErrorText>
            </div>

            <div>
              <Label htmlFor="duration">{t('setup.duration')}</Label>
              <input
                id="duration"
                type="number"
                min={1}
                className={clsx(inputClassWithError(Boolean(showError('duration'))), 'w-40! font-mono')}
                value={config.duration}
                onChange={(e) => setConfig({ duration: Number(e.target.value) })}
                onBlur={() => setTouched((prev) => ({ ...prev, duration: true }))}
              />
              <ErrorText>{showError('duration')}</ErrorText>
            </div>
          </div>
        )}
      </Card>

      <div className="sticky bottom-0 -mx-6 flex shrink-0 items-center justify-between border-t border-hidra-border bg-hidra-bg/95 px-6 py-4 backdrop-blur">
        <p className="hidden text-xs text-hidra-red sm:block">
          {Object.keys(errors).length > 0 && submitAttempted
            ? t('setup.fixFields')
            : ''}
        </p>
        <button type="submit" disabled={isLaunching} className={clsx(btnPrimary, 'ml-auto px-6')}>
          <Rocket size={16} />
          {isLaunching ? t('setup.launching') : t('setup.launch')}
        </button>
      </div>
    </form>
  )
}
