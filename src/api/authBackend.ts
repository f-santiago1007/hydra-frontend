/**
 * Which auth implementation the app talks to. Purely a function of whether
 * the Cognito env vars are present — they can only be set once the User
 * Pool has actually been provisioned, so their presence is already the
 * right signal without a second manual flag to keep in sync.
 */
export const AUTH_BACKEND: 'cognito' | 'mock' =
  import.meta.env.VITE_COGNITO_USER_POOL_ID && import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID
    ? 'cognito'
    : 'mock'
