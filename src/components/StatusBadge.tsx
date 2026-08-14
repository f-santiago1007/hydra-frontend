import clsx from 'clsx'
import type { TestStatus } from '../api/types'

const STYLES: Record<TestStatus, string> = {
  PENDING: 'bg-hidra-amber/10 text-hidra-amber border-hidra-amber/40',
  RUNNING: 'bg-hidra-green-bg text-hidra-green border-hidra-green-dim/50',
  COMPLETED: 'bg-hidra-blue/10 text-hidra-blue border-hidra-blue/40',
  ABORTED: 'bg-hidra-red-bg text-hidra-red border-hidra-red-dim/50',
}

export function StatusBadge({ status }: { status: TestStatus }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-wider',
        STYLES[status],
      )}
    >
      <span
        className={clsx(
          'h-1.5 w-1.5 rounded-full',
          (status === 'PENDING' || status === 'RUNNING') && 'animate-pulse-glow',
          status === 'PENDING' && 'bg-hidra-amber',
          status === 'RUNNING' && 'bg-hidra-green',
          status === 'COMPLETED' && 'bg-hidra-blue',
          status === 'ABORTED' && 'bg-hidra-red',
        )}
      />
      {status}
    </span>
  )
}
