import { Link, useLocation } from 'react-router-dom'
import { Crosshair, History, LineChart, LogOut, Settings, User } from 'lucide-react'
import { t } from '../i18n'
import { useAuthStore } from '../store/authStore'
import { useTestStore } from '../store/testStore'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../components/ui/navigation-menu'

const performanceRoutes = ['/setup', '/dashboard', '/history']

export function Header() {
  const { pathname } = useLocation()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const testStatus = useTestStore((s) => s.status)
  const hasActiveTest = testStatus === 'PENDING' || testStatus === 'RUNNING'

  const isHome = pathname === '/'
  const isPerformanceSection = performanceRoutes.includes(pathname)
  const isProfileSection = pathname === '/configuracoes'

  return (
    <header className="grid h-14 shrink-0 grid-cols-3 items-center border-b border-hidra-border bg-hidra-panel px-5">
      {/* Explicit text colour: the base layer paints bare anchors green, which
          would swallow the wordmark. */}
      <Link
        to="/"
        aria-label={t('nav.home')}
        className="flex items-center gap-2.5 justify-self-start rounded-md text-hidra-text transition-opacity hover:opacity-80"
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

      <NavigationMenu className="justify-self-center">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild active={isHome} variant="trigger">
              <Link to="/">{t('nav.home')}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger active={isPerformanceSection}>
              {t('nav.performanceTest')}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink asChild active={pathname === '/setup'}>
                <Link to="/setup">
                  <Crosshair size={15} />
                  {t('nav.newTest')}
                </Link>
              </NavigationMenuLink>
              <NavigationMenuLink asChild active={pathname === '/dashboard'}>
                <Link to="/dashboard" className="justify-between">
                  <span className="flex items-center gap-2.5">
                    <LineChart size={15} />
                    {t('nav.activeTest')}
                  </span>
                  {hasActiveTest && (
                    <span className="h-2 w-2 shrink-0 animate-pulse-glow rounded-full bg-hidra-green" />
                  )}
                </Link>
              </NavigationMenuLink>
              <NavigationMenuLink asChild active={pathname === '/history'}>
                <Link to="/history">
                  <History size={15} />
                  {t('nav.history')}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {user && (
        <NavigationMenu className="justify-self-end">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger active={isProfileSection}>
                <User size={15} />
                <span className="max-w-32 truncate" title={user.name}>
                  {user.name}
                </span>
              </NavigationMenuTrigger>
              <NavigationMenuContent align="end">
                <div className="border-b border-hidra-border-soft px-3.5 py-3">
                  <p className="mb-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-hidra-text-muted">
                    {t('nav.myAccount')}
                  </p>
                  <p className="truncate text-sm font-medium text-hidra-text">{user.name}</p>
                  <p className="truncate font-mono text-xs text-hidra-text-muted">{user.email}</p>
                </div>

                <NavigationMenuLink asChild active={isProfileSection}>
                  <Link to="/configuracoes">
                    <Settings size={15} />
                    {t('nav.settings')}
                  </Link>
                </NavigationMenuLink>

                <NavigationMenuLink asChild tone="danger">
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="border-t border-hidra-border-soft"
                  >
                    <LogOut size={15} />
                    {t('nav.signOut')}
                  </button>
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </header>
  )
}
