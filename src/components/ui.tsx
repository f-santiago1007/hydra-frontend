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
        <h2 className="font-mono text-sm font-semibold tracking-wide text-hidra-text">{title}</h2>
        {subtitle && <p className="text-xs text-hidra-text-muted">{subtitle}</p>}
      </div>
    </div>
  )
}

export function Label({
  children,
  htmlFor,
  className,
}: PropsWithChildren<{ htmlFor?: string; className?: string }>) {
  return (
    <label htmlFor={htmlFor} className={className ?? 'mb-1.5 block text-xs font-medium text-hidra-text-dim'}>
      {children}
    </label>
  )
}

/**
 * Wider gap than the default `Label`, for the section titles above the
 * params/headers/auth/body panels — matches the `space-y-4` rhythm of the
 * rows below them instead of the tighter spacing plain field labels use.
 */
export const sectionLabelClass = 'mb-4 block text-xs font-medium text-hidra-text-dim'

export function ErrorText({ children }: PropsWithChildren) {
  if (!children) return null
  return <p className="mt-1.5 text-xs text-hidra-red">{children}</p>
}

/**
 * The one primary CTA style, shared by every page. Always pairs the green fill
 * with the near-black ink colour so the label stays readable — it is applied to
 * anchors as well as buttons, and a bare `<a>` would otherwise take the green
 * link colour and disappear into the fill.
 */
export const btnPrimary = clsx(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-bold',
  'bg-hidra-green-solid px-5 py-2.5 text-hidra-ink transition-opacity hover:opacity-90',
  'disabled:cursor-not-allowed disabled:opacity-50',
)

/**
 * Note the `w-full`: Tailwind emits it after the fixed `w-*` sizes, so a
 * narrower width passed by a caller needs the important suffix (`w-32!`).
 */
export const inputClass = clsx(
  'w-full rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-2 text-sm text-hidra-text',
  'placeholder:text-hidra-text-muted',
  'focus:border-hidra-green-dim focus:outline-none focus:ring-1 focus:ring-hidra-green-dim',
  'transition-colors',
)

export function inputClassWithError(hasError: boolean) {
  return clsx(inputClass, hasError && 'border-hidra-red focus:border-hidra-red focus:ring-hidra-red')
}
