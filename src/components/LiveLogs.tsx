import { useEffect, useRef } from 'react'
import { TerminalSquare } from 'lucide-react'
import { t } from '../i18n'

export function LiveLogs({ logs }: { logs: string[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [logs])

  return (
    <div className="overflow-hidden rounded-lg border border-hidra-border bg-black">
      <div className="flex items-center gap-2 border-b border-hidra-border-soft bg-hidra-panel px-4 py-2">
        <TerminalSquare size={14} className="text-hidra-green" />
        <span className="text-xs font-medium text-hidra-text-dim">live-logs.stream</span>
      </div>
      <div
        ref={scrollRef}
        className="h-56 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed text-hidra-green/90"
      >
        {logs.length === 0 && <div className="text-hidra-text-muted">{t('dashboard.waitingOutput')}</div>}
        {logs.map((line, i) => (
          <div
            key={i}
            className={
              line.includes('ERROR')
                ? 'text-hidra-red'
                : line.includes('WARN')
                  ? 'text-hidra-amber'
                  : 'text-hidra-green/90'
            }
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  )
}
