import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/**
 * shadcn Card, painted with the Hidra tokens instead of the stock
 * `bg-card`/`text-card-foreground` pair — the app has no shadcn theme layer,
 * the palette in `index.css` is the single source of truth.
 */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'flex flex-col gap-3 rounded-lg border border-hidra-border bg-hidra-panel py-3',
        className,
      )}
      {...props}
    />
  )
}

/**
 * `asChild` lets the header double as something interactive — a collapsible
 * trigger, say — which is why the pieces below are all phrasing content: a
 * `<div>` is not legal inside a `<button>`.
 */
export function CardHeader({
  className,
  asChild = false,
  ...props
}: ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'div'
  return (
    <Comp
      data-slot="card-header"
      className={cn(
        'grid auto-rows-min items-start gap-1 px-4',
        'has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        className,
      )}
      {...props}
    />
  )
}

export function CardTitle({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="card-title"
      className={cn('flex items-center gap-2 text-sm font-semibold text-hidra-text', className)}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="card-description"
      className={cn('block text-xs leading-relaxed text-hidra-text-dim', className)}
      {...props}
    />
  )
}

/** Right-aligned slot in the header row (a badge, a reset button…). */
export function CardAction({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot="card-action"
      className={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', className)}
      {...props}
    />
  )
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-4', className)} {...props} />
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div data-slot="card-footer" className={cn('flex items-center px-4', className)} {...props} />
  )
}
