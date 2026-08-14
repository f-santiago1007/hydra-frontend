import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Braces, Crosshair, Rocket, Target } from 'lucide-react'
import clsx from 'clsx'
import { useTestStore } from '../store/testStore'
import type { HttpMethod, LoadType } from '../api/types'
import { HeaderList } from '../components/HeaderList'
import { Toggle } from '../components/Toggle'
import { Card, CardHeader, ErrorText, Label, inputClass, inputClassWithError } from '../components/ui'

const METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'DELETE']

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

  const bodyJsonError = useMemo(() => {
    if (!config.body.trim()) return null
    try {
      JSON.parse(config.body)
      return null
    } catch {
      return 'Invalid JSON'
    }
  }, [config.body])

  const errors = useMemo(() => {
    const e: Record<string, string> = {}
    if (!config.targetUrl.trim()) {
      e.targetUrl = 'Target URL is required'
    } else if (!isValidUrl(config.targetUrl)) {
      e.targetUrl = 'Enter a valid http(s) URL'
    }
    if (!Number.isFinite(config.vus) || config.vus < 1) {
      e.vus = 'Must be at least 1 virtual user'
    } else if (config.vus > 10_000) {
      e.vus = 'Max 10,000 virtual users'
    }
    if (!Number.isFinite(config.duration) || config.duration <= 0) {
      e.duration = 'Duration must be greater than 0'
    }
    if (bodyJsonError) {
      e.body = bodyJsonError
    }
    return e
  }, [config, bodyJsonError])

  const showError = (field: string) => (touched[field] || submitAttempted) && errors[field]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitAttempted(true)
    if (Object.keys(errors).length > 0) return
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold text-hidra-text">
          <Crosshair className="text-hidra-green" size={22} />
          Strike Configurator
        </h1>
        <p className="mt-1 text-sm text-hidra-text-dim">
          Define the target and load profile, then unleash the Lambda swarm.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Target Configuration"
          subtitle="Where and how Hidra will strike"
          icon={<Target size={16} />}
        />
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
            <div>
              <Label htmlFor="targetUrl">Target URL</Label>
              <input
                id="targetUrl"
                className={inputClassWithError(Boolean(showError('targetUrl')))}
                placeholder="https://api.example.com/checkout"
                value={config.targetUrl}
                onChange={(e) => setConfig({ targetUrl: e.target.value })}
                onBlur={() => setTouched((t) => ({ ...t, targetUrl: true }))}
              />
              <ErrorText>{showError('targetUrl')}</ErrorText>
            </div>
            <div>
              <Label htmlFor="method">HTTP Method</Label>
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

          <div>
            <Label>Custom Headers</Label>
            <HeaderList headers={config.headers} onChange={(headers) => setConfig({ headers })} />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <Label>
                <span className="inline-flex items-center gap-1.5">
                  <Braces size={12} /> Request Body / Payload
                </span>
              </Label>
              <button
                type="button"
                onClick={formatBody}
                disabled={!!bodyJsonError || !config.body.trim()}
                className="text-xs font-medium text-hidra-text-dim hover:text-hidra-green disabled:cursor-not-allowed disabled:opacity-40"
              >
                Format JSON
              </button>
            </div>
            <textarea
              rows={8}
              spellCheck={false}
              className={clsx(
                inputClassWithError(Boolean(showError('body'))),
                'font-mono text-xs leading-relaxed',
              )}
              placeholder={'{\n  "email": "user@example.com"\n}'}
              value={config.body}
              onChange={(e) => setConfig({ body: e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, body: true }))}
            />
            <ErrorText>{showError('body')}</ErrorText>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Load Profile"
          subtitle="Attack shape and intensity"
          icon={<Rocket size={16} />}
        />
        <div className="space-y-5 p-5">
          <div>
            <Label>Load Type</Label>
            <Toggle<LoadType>
              value={config.type}
              onChange={(type) => setConfig({ type })}
              options={[
                { value: 'API', label: 'API Load (k6)', description: 'Raw HTTP throughput' },
                {
                  value: 'BROWSER',
                  label: 'Browser Simulation',
                  description: 'Puppeteer / Playwright',
                },
              ]}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <Label htmlFor="vus">Virtual Users (VUs)</Label>
              <span className="font-mono text-xs text-hidra-green">
                {config.vus.toLocaleString()}
              </span>
            </div>
            <input
              id="vus-slider"
              aria-label="Virtual Users slider"
              type="range"
              min={1}
              max={10_000}
              step={1}
              value={config.vus}
              onChange={(e) => setConfig({ vus: Number(e.target.value) })}
              className="w-full accent-hidra-green"
            />
            <div className="mt-2 flex items-center gap-3">
              <input
                id="vus"
                type="number"
                min={1}
                max={10_000}
                className={clsx(inputClassWithError(Boolean(showError('vus'))), 'w-32')}
                value={config.vus}
                onChange={(e) => setConfig({ vus: Number(e.target.value) })}
                onBlur={() => setTouched((t) => ({ ...t, vus: true }))}
              />
              <span className="text-xs text-hidra-text-muted">1 – 10,000</span>
            </div>
            <ErrorText>{showError('vus')}</ErrorText>
          </div>

          <div>
            <Label htmlFor="duration">Duration (seconds)</Label>
            <input
              id="duration"
              type="number"
              min={1}
              className={clsx(inputClassWithError(Boolean(showError('duration'))), 'w-40')}
              value={config.duration}
              onChange={(e) => setConfig({ duration: Number(e.target.value) })}
              onBlur={() => setTouched((t) => ({ ...t, duration: true }))}
            />
            <ErrorText>{showError('duration')}</ErrorText>
          </div>
        </div>
      </Card>

      <div className="sticky bottom-0 -mx-6 flex items-center justify-between border-t border-hidra-border bg-hidra-bg/95 px-6 py-4 backdrop-blur">
        <p className="hidden text-xs text-hidra-text-muted sm:block">
          {Object.keys(errors).length > 0 && submitAttempted
            ? 'Fix the highlighted fields before launching.'
            : 'Ready to strike.'}
        </p>
        <button
          type="submit"
          disabled={isLaunching}
          className="ml-auto flex items-center gap-2 rounded-md bg-hidra-green px-6 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Rocket size={16} />
          {isLaunching ? 'Launching...' : 'Launch Hidra'}
        </button>
      </div>
    </form>
  )
}
