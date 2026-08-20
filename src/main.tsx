import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { applyDocumentLang } from './i18n'
import { configureAmplify } from './lib/amplifyConfig'
import { AuthGate } from './components/AuthGate'

applyDocumentLang()
configureAmplify()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthGate>
      <App />
    </AuthGate>
  </StrictMode>,
)
