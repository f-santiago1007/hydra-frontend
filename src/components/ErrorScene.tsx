import { Link, useLocation } from 'react-router-dom'
import { t } from '../i18n'
import { btnPrimary } from './ui'
import { HackerTitle } from './HackerTitle'
import { HydraMascot } from './HydraMascot'

interface ErrorSceneProps {
  code: string
  tone: 'green' | 'red'
  title: string
  description: string
}

export function ErrorScene({ code, tone, title, description }: ErrorSceneProps) {
  const location = useLocation()

  return (
    <div className="flex h-full min-h-[60svh] flex-col items-center justify-center gap-6 text-center">
      <HackerTitle
        text={code}
        tone={tone}
        glow
        className="font-mono text-7xl font-bold tracking-tight sm:text-8xl"
      />

      <HydraMascot variant={tone === 'red' ? 'blocked' : 'lost'} />

      <div className="max-w-sm space-y-2">
        <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-hidra-text">{title}</h1>
        <p className="text-sm text-hidra-text-dim">{description}</p>
      </div>

      <div className="rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-1.5 font-mono text-xs">
        <span className="text-hidra-text-muted">{t('error.requestedPath')}: </span>
        <span className={tone === 'red' ? 'text-hidra-red' : 'text-hidra-green'}>{location.pathname}</span>
      </div>

      <Link to="/" className={btnPrimary}>
        {t('error.backHome')}
      </Link>
    </div>
  )
}
