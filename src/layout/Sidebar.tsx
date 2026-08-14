import { NavLink } from 'react-router-dom'
import { ChevronsLeft, ChevronsRight, Crosshair, History, LineChart } from 'lucide-react'
import clsx from 'clsx'
import { useTestStore } from '../store/testStore'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const navItems = [
  { to: '/setup', label: 'New Test', icon: Crosshair },
  { to: '/dashboard', label: 'Active Test', icon: LineChart },
  { to: '/history', label: 'History', icon: History },
]

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const status = useTestStore((s) => s.status)
  const isActive = status === 'PENDING' || status === 'RUNNING'

  return (
    <aside
      className={clsx(
        'flex h-full flex-col border-r border-hidra-border bg-hidra-panel transition-all duration-200',
        collapsed ? 'w-16' : 'w-60',
      )}
    >
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive: linkActive }) =>
              clsx(
                'group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                linkActive
                  ? 'bg-hidra-green-bg text-hidra-green'
                  : 'text-hidra-text-dim hover:bg-hidra-panel-alt hover:text-hidra-text',
              )
            }
          >
            <Icon size={18} strokeWidth={2} className="shrink-0" />
            {!collapsed && (
              <span className="flex-1 whitespace-nowrap">{label}</span>
            )}
            {!collapsed && to === '/dashboard' && isActive && (
              <span className="h-2 w-2 shrink-0 animate-pulse-glow rounded-full bg-hidra-green" />
            )}
            {collapsed && to === '/dashboard' && isActive && (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-hidra-green" />
            )}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={onToggle}
        className="m-3 flex items-center justify-center gap-2 rounded-md border border-hidra-border py-2 text-xs font-medium text-hidra-text-dim transition-colors hover:border-hidra-green-dim hover:text-hidra-green"
      >
        {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  )
}
