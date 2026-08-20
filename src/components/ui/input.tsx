import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/**
 * Invalid state is driven by `aria-invalid` (the shadcn convention) rather than
 * a second colour class: the attribute selector Tailwind emits outranks the
 * base `border-*`/`ring-*` utilities on specificity, so it wins no matter what
 * order the stylesheet happens to put them in — which matters here because
 * `cn` is plain clsx and cannot dedupe conflicting utilities.
 */
export function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-9 w-full min-w-0 rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-2',
        'text-sm text-hidra-text placeholder:text-hidra-text-muted',
        'transition-colors outline-none',
        'focus-visible:border-hidra-green-dim focus-visible:ring-1 focus-visible:ring-hidra-green-dim',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'aria-invalid:border-hidra-red aria-invalid:focus-visible:border-hidra-red aria-invalid:focus-visible:ring-hidra-red',
        className,
      )}
      {...props}
    />
  )
}
