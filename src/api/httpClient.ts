import axios from 'axios'
import { fetchAuthSession } from 'aws-amplify/auth'
import { AUTH_BACKEND } from './authBackend'
import { useAuthStore } from '../store/authStore'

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

httpClient.interceptors.request.use(async (config) => {
  if (AUTH_BACKEND !== 'cognito') return config
  const { tokens } = await fetchAuthSession()
  if (tokens?.accessToken) config.headers.Authorization = `Bearer ${tokens.accessToken.toString()}`
  return config
})

httpClient.interceptors.response.use(
  (res) => res,
  async (err) => {
    // A dead/revoked session — drop it locally so `RequireAuth` bounces to
    // `/login` instead of the app quietly refetching against a 401 forever.
    if (AUTH_BACKEND === 'cognito' && err.response?.status === 401) {
      await useAuthStore.getState().logout()
    }
    return Promise.reject(err)
  },
)
