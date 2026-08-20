import { create } from 'zustand'
import { mockApi } from '../api/mockApi'
import type { HistoryEntry, MetricsResponse, TestConfig, TestStatus } from '../api/types'
import { t } from '../i18n'
import { clampNumberInput, clampText } from '../constants'

const POLL_INTERVAL_MS = 2_000

function emptyConfig(): TestConfig {
  return {
    targetUrl: '',
    method: 'GET',
    headers: [{ id: crypto.randomUUID(), key: '', value: '', enabled: true }],
    queryParams: [{ id: crypto.randomUUID(), key: '', value: '', enabled: true }],
    auth: {
      type: 'none',
      basic: { username: '', password: '' },
      bearer: { token: '' },
      apiKey: { key: '', value: '', addTo: 'header' },
      awsIam: { accessKeyId: '', secretAccessKey: '', region: '', service: '', sessionToken: '' },
    },
    body: '',
    vus: 50,
    rampUp: 10,
    duration: 60,
    type: 'API',
  }
}

/**
 * Second enforcement point for the field ceilings. The `maxLength` attributes
 * and the digit caps on the numeric inputs cover normal typing and pasting, but
 * they live in the DOM and can be removed from devtools; nothing reaches the API
 * layer without passing here.
 */
function clampConfig(patch: Partial<TestConfig>): Partial<TestConfig> {
  const next: Partial<TestConfig> = { ...patch }
  if (next.targetUrl !== undefined) next.targetUrl = clampText(next.targetUrl)
  if (next.body !== undefined) next.body = clampText(next.body)
  if (next.vus !== undefined) next.vus = clampNumberInput(next.vus)
  if (next.rampUp !== undefined) next.rampUp = clampNumberInput(next.rampUp)
  if (next.duration !== undefined) next.duration = clampNumberInput(next.duration)
  if (next.headers !== undefined) {
    next.headers = next.headers.map((h) => ({
      ...h,
      key: clampText(h.key),
      value: clampText(h.value),
    }))
  }
  if (next.queryParams !== undefined) {
    next.queryParams = next.queryParams.map((p) => ({
      ...p,
      key: clampText(p.key),
      value: clampText(p.value),
    }))
  }
  if (next.auth !== undefined) {
    const auth = next.auth
    next.auth = {
      ...auth,
      basic: { username: clampText(auth.basic.username), password: clampText(auth.basic.password) },
      bearer: { token: clampText(auth.bearer.token) },
      apiKey: { ...auth.apiKey, key: clampText(auth.apiKey.key), value: clampText(auth.apiKey.value) },
      awsIam: {
        ...auth.awsIam,
        accessKeyId: clampText(auth.awsIam.accessKeyId),
        secretAccessKey: clampText(auth.awsIam.secretAccessKey),
        region: clampText(auth.awsIam.region),
        service: clampText(auth.awsIam.service),
        sessionToken: clampText(auth.awsIam.sessionToken),
      },
    }
  }
  return next
}

interface TestStore {
  config: TestConfig
  testId: string | null
  status: TestStatus | 'IDLE'
  metrics: MetricsResponse | null
  history: HistoryEntry[]
  historyLoaded: boolean
  isLaunching: boolean
  isAborting: boolean
  error: string | null
  pollHandle: ReturnType<typeof setInterval> | null

  setConfig: (patch: Partial<TestConfig>) => void
  resetConfig: () => void
  launchTest: () => Promise<string | null>
  abortTest: () => Promise<void>
  fetchHistory: () => Promise<void>
  clearActiveTest: () => void
}

export const useTestStore = create<TestStore>((set, get) => ({
  config: emptyConfig(),
  testId: null,
  status: 'IDLE',
  metrics: null,
  history: [],
  historyLoaded: false,
  isLaunching: false,
  isAborting: false,
  error: null,
  pollHandle: null,

  setConfig: (patch) => set((s) => ({ config: { ...s.config, ...clampConfig(patch) } })),

  resetConfig: () => set({ config: emptyConfig() }),

  launchTest: async () => {
    set({ isLaunching: true, error: null })
    try {
      const res = await mockApi.startTest(get().config)
      set({ testId: res.testId, status: res.status, isLaunching: false })

      const poll = async () => {
        const currentId = get().testId
        if (!currentId) return
        try {
          const metrics = await mockApi.getMetrics(currentId)
          set({ metrics, status: metrics.status })
          if (metrics.status === 'COMPLETED' || metrics.status === 'ABORTED') {
            const handle = get().pollHandle
            if (handle) clearInterval(handle)
            set({ pollHandle: null })
            get().fetchHistory()
          }
        } catch {
          const handle = get().pollHandle
          if (handle) clearInterval(handle)
          set({ pollHandle: null })
        }
      }

      const handle = setInterval(poll, POLL_INTERVAL_MS)
      set({ pollHandle: handle })
      poll()

      return res.testId
    } catch (err) {
      set({ isLaunching: false, error: err instanceof Error ? err.message : t('error.launchFailed') })
      return null
    }
  },

  abortTest: async () => {
    const { testId, pollHandle } = get()
    if (!testId) return
    set({ isAborting: true, status: 'ABORTED' })
    if (pollHandle) {
      clearInterval(pollHandle)
      set({ pollHandle: null })
    }
    await mockApi.abortTest(testId)
    set((s) => ({
      isAborting: false,
      metrics: s.metrics ? { ...s.metrics, status: 'ABORTED' } : s.metrics,
    }))
    get().fetchHistory()
  },

  fetchHistory: async () => {
    const history = await mockApi.getHistory()
    set({ history, historyLoaded: true })
  },

  clearActiveTest: () => {
    const handle = get().pollHandle
    if (handle) clearInterval(handle)
    set({ testId: null, status: 'IDLE', metrics: null, pollHandle: null })
  },
}))
