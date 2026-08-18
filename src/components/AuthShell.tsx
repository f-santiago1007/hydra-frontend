import type { PropsWithChildren } from 'react'
import { t } from '../i18n'
import { HackerTitle } from './HackerTitle'

export function HidraMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9">
      <path
        d="M24 8 L24 22 M24 22 L14 14 M24 22 L34 14 M24 22 L24 40 M24 30 L15 38 M24 30 L33 38"
        stroke="#39ff14"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="22" r="2.5" fill="#39ff14" />
    </svg>
  )
}

export function AuthShell({
  title,
  glow = false,
  children,
}: PropsWithChildren<{ title: string; glow?: boolean }>) {
  return (
    <div className="flex min-h-svh items-center justify-center bg-hidra-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <HidraMark />
          <HackerTitle
            text="HIDRA_"
            glow={glow}
            className="font-mono text-lg font-bold tracking-wide"
          />
          <p className="text-xs text-hidra-text-muted">{t('auth.tagline')}</p>
        </div>

        <div className="rounded-lg border border-hidra-border bg-hidra-panel p-6">
          <h1 className="mb-5 text-center text-sm font-semibold tracking-wide text-hidra-text">
            {title}
          </h1>
          {children}
        </div>
      </div>
    </div>
  )
}
