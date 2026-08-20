export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'
export type LoadType = 'API' | 'BROWSER'
export type TestStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'ABORTED'

export interface HeaderKV {
  id: string
  key: string
  value: string
  enabled: boolean
}

export interface QueryParamKV {
  id: string
  key: string
  value: string
  enabled: boolean
}

export type AuthType = 'none' | 'bearer' | 'basic' | 'apiKey' | 'awsIam'

export interface BasicAuthConfig {
  username: string
  password: string
}

export interface BearerAuthConfig {
  token: string
}

export interface ApiKeyAuthConfig {
  key: string
  value: string
  addTo: 'header' | 'query'
}

export interface AwsIamAuthConfig {
  accessKeyId: string
  secretAccessKey: string
  region: string
  service: string
  sessionToken: string
}

export interface AuthConfig {
  type: AuthType
  basic: BasicAuthConfig
  bearer: BearerAuthConfig
  apiKey: ApiKeyAuthConfig
  awsIam: AwsIamAuthConfig
}

export interface TestConfig {
  targetUrl: string
  method: HttpMethod
  headers: HeaderKV[]
  queryParams: QueryParamKV[]
  auth: AuthConfig
  body: string
  vus: number
  /** Seconds spent ramping from 0 up to `vus`; the rest of `duration` holds at `vus`. */
  rampUp: number
  /** Total run length in seconds, ramp included. */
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

export interface AuthUser {
  name: string
  email: string
}

export interface LoginResult {
  /** Present when login succeeds outright (MFA disabled or not required for this user). */
  token?: string
  user?: AuthUser
  /** Present when the credentials were valid but an MFA challenge must be completed. */
  mfaRequired?: boolean
}

export interface MfaVerifyResult {
  token: string
  user: AuthUser
}

export interface RegisterResult {
  ok: true
}

export interface PasswordResetResult {
  ok: true
}
