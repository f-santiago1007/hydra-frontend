import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, LogOut, Settings, User } from 'lucide-react'
import clsx from 'clsx'
import { t } from '../i18n'
import { useAuthStore } from '../store/authStore'

/** Grace period before a hover-out closes the menu, so clipping a corner on the
 *  way to an item does not dismiss it. */
const CLOSE_DELAY_MS = 120

export function UserMenu() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelPendingClose = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const openOnHover = () => {
    cancelPendingClose()
    setOpen(true)
  }

  const closeAfterDelay = () => {
    cancelPendingClose()
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
  }

  // A pending timer must not fire against an unmounted component
  useEffect(() => cancelPendingClose, [])

  useEffect(() => {
    if (!open) return

    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!user) return null

  return (
    <div
      className="relative"
      ref={rootRef}
      onMouseEnter={openOnHover}
      onMouseLeave={closeAfterDelay}
    >
      <button
        type="button"
        // Kept alongside hover so the menu is still reachable by keyboard and
        // on touch screens, where no hover event ever fires.
        onClick={() => setOpen((v) => !v)}
        onFocus={cancelPendingClose}
        aria-expanded={open}
        aria-haspopup="menu"
        // No visible label any more, so the icon needs an accessible name
        aria-label={t('nav.openUserMenu')}
        className={clsx(
          // No background on hover or while open — the green icon carries the
          // state on its own, against the header's own panel colour.
          'group flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors',
          open ? 'text-hidra-text' : 'text-hidra-text-dim hover:text-hidra-text',
        )}
      >
        {/* The brand accent lands on the profile icon itself; the chevron just
            follows the button's own colour so the green stays a single mark. */}
        <User
          size={18}
          className={clsx(
            'transition-colors',
            open ? 'text-hidra-green' : 'group-hover:text-hidra-green',
          )}
        />
        <ChevronDown
          size={14}
          className={clsx('shrink-0 transition-transform', open && 'rotate-180')}
        />
      </button>

      {/* The 8px offset below the button is padding on this positioning wrapper
          rather than a margin on the panel, so the pointer stays inside the
          hover region on its way down. As a margin it would cross dead space,
          firing mouseleave and closing the menu before it could be reached. */}
      <div
        className={clsx('absolute right-0 top-full z-20 w-56 pt-2', !open && 'pointer-events-none')}
      >
        <div
          role="menu"
          aria-hidden={!open}
          className={clsx(
            'origin-top-right overflow-hidden rounded-md border border-hidra-border bg-hidra-panel shadow-lg shadow-black/40',
            'transition-[opacity,transform] duration-150 ease-out',
            open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0',
          )}
        >
          <div className="border-b border-hidra-border-soft px-3.5 py-3">
            {/* Eyebrow label, per the spec's 0.68rem uppercase mono style */}
            <p className="mb-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-hidra-text-muted">
              {t('nav.myAccount')}
            </p>
            <p className="truncate text-sm font-medium text-hidra-text">{user.name}</p>
            <p className="truncate font-mono text-xs text-hidra-text-muted">{user.email}</p>
          </div>

          <Link
            to="/configuracoes"
            role="menuitem"
            tabIndex={open ? undefined : -1}
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-hidra-text transition-colors hover:bg-hidra-panel-alt"
          >
            <Settings size={15} />
            {t('nav.settings')}
          </Link>

          <button
            type="button"
            role="menuitem"
            tabIndex={open ? undefined : -1}
            onClick={() => {
              setOpen(false)
              logout()
            }}
            className="flex w-full items-center gap-2.5 border-t border-hidra-border-soft px-3.5 py-2.5 text-left text-sm text-hidra-red transition-colors hover:bg-hidra-red-bg"
          >
            <LogOut size={15} />
            {t('nav.signOut')}
          </button>
        </div>
      </div>
    </div>
  )
}
