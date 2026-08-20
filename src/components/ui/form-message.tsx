import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/** shadcn's form error line, without the react-hook-form context around it. */
export function FormMessage({ className, children, ...props }: ComponentProps<'p'>) {
  if (!children) return null
  return (
    <p
      data-slot="form-message"
      role="alert"
      className={cn('text-xs text-hidra-red', className)}
      {...props}
    >
      {children}
    </p>
  )
}
