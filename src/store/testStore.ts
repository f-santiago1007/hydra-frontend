import { create } from 'zustand'
import { mockApi } from '../api/mockApi'
import type { HistoryEntry, MetricsResponse, TestConfig, TestStatus } from '../api/types'

const POLL_INTERVAL_MS = 2_000

function emptyConfig(): TestConfig {
  return {
    targetUrl: '',
    method: 'GET',
    headers: [{ id: crypto.randomUUID(), key: '', value: '' }],
    body: '',
    vus: 50,
    duration: 60,
    type: 'API',
  }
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

  setConfig: (patch) => set((s) => ({ config: { ...s.config, ...patch } })),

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
      set({ isLaunching: false, error: err instanceof Error ? err.message : 'Failed to launch test' })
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
