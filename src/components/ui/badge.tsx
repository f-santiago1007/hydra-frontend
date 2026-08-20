import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/* Tones are cva variants rather than classes callers bolt on, because
 * `cn` is plain clsx (see lib/utils) and never dedupes conflicting
 * colour utilities — exactly one branch must win per render. */
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-hidra-border bg-hidra-panel-alt text-hidra-text-dim',
        accent: 'border-hidra-green-dim/40 bg-hidra-green-bg text-hidra-green',
        destructive: 'border-hidra-red-dim/40 bg-hidra-red-bg text-hidra-red',
        outline: 'border-hidra-border bg-transparent text-hidra-text-dim',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span'
  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { badgeVariants }
