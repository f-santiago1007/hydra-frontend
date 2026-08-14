import type {
  AbortResponse,
  HistoryEntry,
  MetricsResponse,
  StartTestResponse,
  StatusCodeBreakdown,
  TestConfig,
  TestStatus,
} from './types'

/**
 * Mock service layer standing in for the AWS backend. Simulates
 * PENDING -> RUNNING -> COMPLETED over a fixed 30s window, generating
 * fluctuating telemetry so the dashboard has something real to chart.
 */

const NETWORK_DELAY_MS = 400
const PENDING_MS = 3_000
const TOTAL_MS = 30_000
const TICK_MS = 1_000

function delay<T>(value: T, ms = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

function randRange(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function nowStamp() {
  const d = new Date()
  return d.toTimeString().slice(0, 8)
}

function genTestId() {
  return `hidra-run-${Math.random().toString(36).slice(2, 8)}`
}

interface RunningTest {
  testId: string
  config: TestConfig
  status: TestStatus
  startedAt: number
  currentTps: number
  p90: number
  p99: number
  errorRate: number
  maxTps: number
  tpsSum: number
  p90Sum: number
  sampleCount: number
  timestamps: number[]
  tpsSeries: MetricsResponse['tpsSeries']
  latencySeries: MetricsResponse['latencySeries']
  statusCodes: StatusCodeBreakdown
  logs: string[]
  intervalId: ReturnType<typeof setInterval> | null
}

const runningTests = new Map<string, RunningTest>()

const history: HistoryEntry[] = [
  {
    testId: 'hidra-run-a1b2c3',
    date: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    targetUrl: 'https://api.example.com/checkout',
    vus: 500,
    maxTps: 812,
    avgP90: 142,
    status: 'COMPLETED',
  },
  {
    testId: 'hidra-run-d4e5f6',
    date: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    targetUrl: 'https://staging.acme.io/api/v2/orders',
    vus: 2000,
    maxTps: 2140,
    avgP90: 310,
    status: 'COMPLETED',
  },
  {
    testId: 'hidra-run-g7h8i9',
    date: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    targetUrl: 'https://api.example.com/search',
    vus: 100,
    maxTps: 95,
    avgP90: 88,
    status: 'ABORTED',
  },
]

function baselineTps(vus: number) {
  return vus * randRange(0.55, 0.85)
}

function completeTest(test: RunningTest, finalStatus: TestStatus) {
  if (test.intervalId) {
    clearInterval(test.intervalId)
    test.intervalId = null
  }
  test.status = finalStatus
  test.logs = [
    ...test.logs,
    `[${nowStamp()}] Test ${finalStatus === 'COMPLETED' ? 'completed' : 'aborted'}. Lambdas torn down.`,
  ]

  history.unshift({
    testId: test.testId,
    date: new Date(test.startedAt).toISOString(),
    targetUrl: test.config.targetUrl,
    vus: test.config.vus,
    maxTps: Math.round(test.maxTps),
    avgP90: test.sampleCount > 0 ? Math.round(test.p90Sum / test.sampleCount) : 0,
    status: finalStatus,
  })
}

function tick(test: RunningTest) {
  const elapsed = Date.now() - test.startedAt

  if (test.status === 'PENDING' && elapsed >= PENDING_MS) {
    test.status = 'RUNNING'
    test.logs = [
      ...test.logs,
      `[${nowStamp()}] Lambda swarm provisioned. Striking ${test.config.method} ${test.config.targetUrl} with ${test.config.vus} VUs`,
    ]
  }

  if (test.status === 'RUNNING') {
    const t = Math.round(elapsed / 1000)
    const rampWindow = 5_000
    const ramp = Math.min(1, (elapsed - PENDING_MS) / rampWindow)
    const tps = Math.max(0, baselineTps(test.config.vus) * ramp + randRange(-5, 5))

    const isLatencySpike = Math.random() < 0.06
    const p90 = 60 + randRange(-10, 50) + (isLatencySpike ? randRange(150, 450) : 0)
    const p99 = p90 * randRange(1.3, 2.4)

    const isErrorSpike = Math.random() < 0.05
    const errorRate = Number((isErrorSpike ? randRange(3, 12) : randRange(0, 0.6)).toFixed(2))

    test.currentTps = Math.round(tps)
    test.p90 = Math.round(p90)
    test.p99 = Math.round(p99)
    test.errorRate = errorRate
    test.maxTps = Math.max(test.maxTps, test.currentTps)
    test.tpsSum += test.currentTps
    test.p90Sum += test.p90
    test.sampleCount += 1

    test.timestamps = [...test.timestamps, Date.now()]
    test.tpsSeries = [...test.tpsSeries, { t, tps: test.currentTps }].slice(-60)
    test.latencySeries = [...test.latencySeries, { t, p90: test.p90, p99: test.p99 }].slice(-60)

    const totalReqs = Math.max(1, test.currentTps)
    const errCount = Math.round(totalReqs * (errorRate / 100))
    const c5xx = isErrorSpike ? errCount : Math.round(errCount * 0.25)
    const c4xx = Math.max(0, errCount - c5xx)
    const c2xx = Math.max(0, totalReqs - c5xx - c4xx)
    test.statusCodes = {
      '2xx': test.statusCodes['2xx'] + c2xx,
      '4xx': test.statusCodes['4xx'] + c4xx,
      '5xx': test.statusCodes['5xx'] + c5xx,
    }

    const newLogs: string[] = []
    if (isErrorSpike) {
      newLogs.push(
        `[${nowStamp()}] ERROR 5xx spike — ${c5xx} failed requests against ${test.config.targetUrl} (error rate ${errorRate}%)`,
      )
    }
    if (isLatencySpike) {
      newLogs.push(`[${nowStamp()}] WARN latency spike detected — p99 ${test.p99}ms`)
    }
    if (newLogs.length > 0) {
      test.logs = [...test.logs, ...newLogs].slice(-300)
    }
  }

  if (elapsed >= TOTAL_MS && test.status === 'RUNNING') {
    completeTest(test, 'COMPLETED')
  }
}

function toMetricsResponse(test: RunningTest): MetricsResponse {
  return {
    testId: test.testId,
    status: test.status,
    currentTps: test.currentTps,
    p90: test.p90,
    p99: test.p99,
    errorRate: test.errorRate,
    timestamps: test.timestamps,
    tpsSeries: test.tpsSeries,
    latencySeries: test.latencySeries,
    statusCodes: test.statusCodes,
    logs: test.logs,
    targetUrl: test.config.targetUrl,
    vus: test.config.vus,
  }
}

export const mockApi = {
  async startTest(config: TestConfig): Promise<StartTestResponse> {
    const testId = genTestId()
    const test: RunningTest = {
      testId,
      config,
      status: 'PENDING',
      startedAt: Date.now(),
      currentTps: 0,
      p90: 0,
      p99: 0,
      errorRate: 0,
      maxTps: 0,
      tpsSum: 0,
      p90Sum: 0,
      sampleCount: 0,
      timestamps: [],
      tpsSeries: [],
      latencySeries: [],
      statusCodes: { '2xx': 0, '4xx': 0, '5xx': 0 },
      logs: [`[${nowStamp()}] Test ${testId} queued. Provisioning Lambda fleet across regions...`],
      intervalId: null,
    }
    test.intervalId = setInterval(() => tick(test), TICK_MS)
    runningTests.set(testId, test)
    return delay({ testId, status: test.status })
  },

  async abortTest(testId: string): Promise<AbortResponse> {
    const test = runningTests.get(testId)
    if (test && test.status !== 'COMPLETED' && test.status !== 'ABORTED') {
      completeTest(test, 'ABORTED')
    }
    return delay({ status: 'ABORTED' }, 150)
  },

  async getMetrics(testId: string): Promise<MetricsResponse> {
    const test = runningTests.get(testId)
    if (!test) {
      throw new Error(`Unknown testId: ${testId}`)
    }
    return delay(toMetricsResponse(test), 120)
  },

  async getHistory(): Promise<HistoryEntry[]> {
    return delay([...history], 300)
  },
}
