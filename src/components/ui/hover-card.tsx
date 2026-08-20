import * as HoverCardPrimitive from '@radix-ui/react-hover-card'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

export function HoverCard(props: ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root {...props} />
}

export function HoverCardTrigger(props: ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return <HoverCardPrimitive.Trigger {...props} />
}

export function HoverCardContent({
  className,
  side = 'right',
  sideOffset = 12,
  ...props
}: ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        side={side}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-64 rounded-md border border-hidra-border bg-hidra-panel p-3.5 shadow-lg shadow-black/40 outline-none',
          'data-[state=closed]:animate-hovercard-out',
          'data-[state=open]:data-[side=right]:animate-hovercard-in-right',
          'data-[state=open]:data-[side=left]:animate-hovercard-in-left',
          'data-[state=open]:data-[side=top]:animate-nav-in',
          'data-[state=open]:data-[side=bottom]:animate-nav-in',
          className,
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}
