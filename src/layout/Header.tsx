import { Link } from 'react-router-dom'
import { t } from '../i18n'
import { UserMenu } from '../components/UserMenu'

export function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-hidra-border bg-hidra-panel px-5">
      {/* Explicit text colour: the base layer paints bare anchors green, which
          would swallow the wordmark. */}
      <Link
        to="/"
        aria-label={t('nav.home')}
        className="flex items-center gap-2.5 rounded-md text-hidra-text transition-opacity hover:opacity-80"
      >
        <svg viewBox="0 0 48 48" fill="none" className="h-6 w-6">
          <path
            d="M24 8 L24 22 M24 22 L14 14 M24 22 L34 14 M24 22 L24 40 M24 30 L15 38 M24 30 L33 38"
            stroke="#39ff14"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="22" r="2.5" fill="#39ff14" />
        </svg>
        <span className="font-mono text-base font-bold tracking-wide">
          HIDRA<span className="text-hidra-green">_</span>
        </span>
      </Link>

      <UserMenu />
    </header>
  )
}
