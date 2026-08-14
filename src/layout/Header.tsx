import { ShieldCheck } from 'lucide-react'

export function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-hidra-border bg-hidra-panel px-5">
      <div className="flex items-center gap-2.5">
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
        <span className="font-mono text-base font-bold tracking-wide text-hidra-text">
          HIDRA<span className="text-hidra-green">_</span>
        </span>
        <span className="hidden text-xs text-hidra-text-muted sm:inline">
          distributed load testing platform
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-hidra-green-dim/40 bg-hidra-green-bg px-3 py-1.5 text-xs font-medium text-hidra-green">
        <ShieldCheck size={14} />
        <span className="hidden sm:inline">AWS cost:</span>
        <span>healthy</span>
      </div>
    </header>
  )
}
