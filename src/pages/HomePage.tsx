import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Crosshair, History as HistoryIcon, LineChart, User } from 'lucide-react'
import { t, tPlural } from '../i18n'
import { useAuthStore } from '../store/authStore'
import { useTestStore } from '../store/testStore'
import { StatusBadge } from '../components/StatusBadge'

export function HomePage() {
  const user = useAuthStore((s) => s.user)
  const status = useTestStore((s) => s.status)
  const history = useTestStore((s) => s.history)
  const historyLoaded = useTestStore((s) => s.historyLoaded)
  const fetchHistory = useTestStore((s) => s.fetchHistory)

  useEffect(() => {
    if (!historyLoaded) fetchHistory()
  }, [historyLoaded, fetchHistory])

  const isLive = status === 'PENDING' || status === 'RUNNING'

  const destinations = [
    {
      to: '/setup',
      icon: Crosshair,
      title: t('nav.newTest'),
      description: t('home.card.newTest.description'),
      // Rendered under each card as its live status line
      meta: <span className="text-hidra-text-muted">{t('home.card.newTest.meta')}</span>,
    },
    {
      to: '/dashboard',
      icon: LineChart,
      title: t('nav.activeTest'),
      description: t('home.card.activeTest.description'),
      meta: isLive ? (
        <StatusBadge status={status as 'PENDING' | 'RUNNING'} />
      ) : (
        <span className="text-hidra-text-muted">{t('home.card.activeTest.meta')}</span>
      ),
    },
    {
      to: '/history',
      icon: HistoryIcon,
      title: t('nav.history'),
      description: t('home.card.history.description'),
      meta: (
        <span className="text-hidra-text-muted">
          {historyLoaded ? tPlural('home.card.history.runs', history.length) : t('home.card.history.loading')}
        </span>
      ),
    },
    {
      to: '/configuracoes',
      icon: User,
      title: t('nav.settings'),
      description: t('home.card.settings.description'),
      meta: <span className="truncate text-hidra-text-muted">{user?.email ?? ''}</span>,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-mono text-xl font-bold text-hidra-text">
          {user?.name ? (
            <>
              {t('home.welcome')} <span className="text-hidra-green">{user.name}</span>
            </>
          ) : (
            t('home.welcomeNoName')
          )}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-hidra-text-muted">{t('home.explanation')}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {destinations.map(({ to, icon: Icon, title, description, meta }) => (
          <Link
            key={to}
            to={to}
            className="group flex flex-col rounded-lg border border-hidra-border bg-hidra-panel p-5 text-hidra-text transition-colors hover:border-hidra-green-dim hover:bg-hidra-panel-alt"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hidra-green-dim/30 bg-hidra-green-bg text-hidra-green">
                <Icon size={18} />
              </span>
              <h2 className="flex-1 font-mono text-sm font-bold tracking-wide">{title}</h2>
              <ArrowRight
                size={16}
                className="shrink-0 text-hidra-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-hidra-green"
              />
            </div>

            <p className="mt-3 flex-1 text-sm text-hidra-text-dim">{description}</p>

            <div className="mt-4 flex min-h-6 items-center border-t border-hidra-border-soft pt-3 text-xs">
              {meta}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
