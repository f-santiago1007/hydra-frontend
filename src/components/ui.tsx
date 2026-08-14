import type { PropsWithChildren, ReactNode } from 'react'
import clsx from 'clsx'

export function Card({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={clsx('rounded-lg border border-hidra-border bg-hidra-panel', className)}>
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  subtitle,
  icon,
}: {
  title: string
  subtitle?: string
  icon?: ReactNode
}) {
  return (
    <div className="flex items-center gap-3 border-b border-hidra-border-soft px-5 py-4">
      {icon && <span className="text-hidra-green">{icon}</span>}
      <div>
        <h2 className="text-sm font-semibold tracking-wide text-hidra-text">{title}</h2>
        {subtitle && <p className="text-xs text-hidra-text-muted">{subtitle}</p>}
      </div>
    </div>
  )
}

export function Label({ children, htmlFor }: PropsWithChildren<{ htmlFor?: string }>) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-hidra-text-dim">
      {children}
    </label>
  )
}

export function ErrorText({ children }: PropsWithChildren) {
  if (!children) return null
  return <p className="mt-1.5 text-xs text-hidra-red">{children}</p>
}

export const inputClass = clsx(
  'w-full rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-2 text-sm text-hidra-text',
  'placeholder:text-hidra-text-muted',
  'focus:border-hidra-green-dim focus:outline-none focus:ring-1 focus:ring-hidra-green-dim',
  'transition-colors',
)

export function inputClassWithError(hasError: boolean) {
  return clsx(inputClass, hasError && 'border-hidra-red focus:border-hidra-red focus:ring-hidra-red')
}
