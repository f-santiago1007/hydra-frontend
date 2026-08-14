export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
export type LoadType = 'API' | 'BROWSER'
export type TestStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'ABORTED'

export interface HeaderKV {
  id: string
  key: string
  value: string
}

export interface TestConfig {
  targetUrl: string
  method: HttpMethod
  headers: HeaderKV[]
  body: string
  vus: number
  duration: number
  type: LoadType
}

export interface StartTestResponse {
  testId: string
  status: TestStatus
}

export interface AbortResponse {
  status: TestStatus
}

export interface TpsPoint {
  t: number
  tps: number
}

export interface LatencyPoint {
  t: number
  p90: number
  p99: number
}

export interface StatusCodeBreakdown {
  '2xx': number
  '4xx': number
  '5xx': number
}

export interface MetricsResponse {
  testId: string
  status: TestStatus
  currentTps: number
  p90: number
  p99: number
  errorRate: number
  timestamps: number[]
  tpsSeries: TpsPoint[]
  latencySeries: LatencyPoint[]
  statusCodes: StatusCodeBreakdown
  logs: string[]
  targetUrl: string
  vus: number
}

export interface HistoryEntry {
  testId: string
  date: string
  targetUrl: string
  vus: number
  maxTps: number
  avgP90: number
  status: TestStatus
}
