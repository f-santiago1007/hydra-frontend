import axios from 'axios'

/**
 * Axios instance for the real Hidra backend (AWS API Gateway / Lambda).
 * Not yet consumed anywhere — `mockApi.ts` simulates the same contract
 * locally until the backend is live. Swap `mockApi` imports for
 * `httpClient` calls once endpoints are deployed.
 */
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 10_000,
})
