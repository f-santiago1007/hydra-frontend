import * as LabelPrimitive from '@radix-ui/react-label'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/**
 * Deliberately carries no layout utilities (stock shadcn ships `flex items-center
 * gap-2` here): `cn` is plain clsx and cannot dedupe, so a caller that needs a
 * column would end up with both `items-center` and `items-start` in the DOM and
 * the winner decided by stylesheet order. Callers bring their own layout.
 */
export function Label({ className, ...props }: ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        'select-none text-xs font-medium text-hidra-text-dim',
        'group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
