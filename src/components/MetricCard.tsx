import type { ReactNode } from 'react'
import clsx from 'clsx'

interface MetricCardProps {
  label: string
  value: ReactNode
  unit?: string
  icon?: ReactNode
  tone?: 'green' | 'red' | 'neutral'
}

const TONE_TEXT: Record<NonNullable<MetricCardProps['tone']>, string> = {
  green: 'text-hidra-green',
  red: 'text-hidra-red',
  neutral: 'text-hidra-text',
}

export function MetricCard({ label, value, unit, icon, tone = 'neutral' }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-hidra-border bg-hidra-panel p-4">
      <div className="flex items-center justify-between text-hidra-text-dim">
        <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
        {icon}
      </div>
      <div className={clsx('mt-2 font-mono text-2xl font-bold', TONE_TEXT[tone])}>
        {value}
        {unit && <span className="ml-1 text-sm font-normal text-hidra-text-muted">{unit}</span>}
      </div>
    </div>
  )
}
