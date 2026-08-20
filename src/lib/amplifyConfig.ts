import { Amplify } from 'aws-amplify'
import { AUTH_BACKEND } from '../api/authBackend'

/** No-op under the mock backend — nothing in `aws-amplify/auth` is called there. */
export function configureAmplify(): void {
  if (AUTH_BACKEND !== 'cognito') return

  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID,
        userPoolClientId: import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID,
        signUpVerificationMethod: 'code',
      },
    },
  })
}
