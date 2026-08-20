import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import type { ComponentProps } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

export function NavigationMenu({
  className,
  children,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      className={cn('relative flex max-w-max flex-1 items-center justify-center', className)}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Root>
  )
}

export function NavigationMenuList({
  className,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      className={cn('flex flex-1 list-none items-center gap-1', className)}
      {...props}
    />
  )
}

export function NavigationMenuItem({
  className,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item className={cn('relative', className)} {...props} />
}

const triggerBase =
  'group inline-flex h-9 w-max items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium outline-none transition-colors disabled:pointer-events-none disabled:opacity-50'

/* `plain clsx` (see lib/utils) never dedupes conflicting utilities the way a
 * tailwind-merge `cn` would — two colour classes on the same element leave
 * both in the DOM and the winner depends on Tailwind's generated stylesheet
 * order, not on which class was written last. So "active" is a prop, not an
 * extra class bolted onto the default tone: each render picks exactly one
 * branch below, never both. */
const triggerTone = {
  default: 'text-hidra-text-dim hover:text-hidra-text focus-visible:text-hidra-text data-[state=open]:text-hidra-text',
  active: 'text-hidra-green hover:text-hidra-green focus-visible:text-hidra-green data-[state=open]:text-hidra-green',
} as const

export const navigationMenuTriggerStyle = cn(triggerBase, triggerTone.default)

export function NavigationMenuTrigger({
  className,
  active = false,
  children,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.Trigger> & { active?: boolean }) {
  return (
    <NavigationMenuPrimitive.Trigger
      className={cn(triggerBase, triggerTone[active ? 'active' : 'default'], className)}
      {...props}
    >
      {children}
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="relative top-px shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

/** `'start'` anchors the panel to the trigger's left edge (default — fine for
 *  items near the left/centre of the header). `'end'` anchors it to the
 *  right edge instead, so a panel on the header's rightmost item doesn't
 *  overflow the viewport. */
const contentAlign = {
  start: 'left-0 origin-top-left',
  end: 'right-0 origin-top-right',
} as const

export function NavigationMenuContent({
  className,
  align = 'start',
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.Content> & { align?: 'start' | 'end' }) {
  return (
    <NavigationMenuPrimitive.Content
      className={cn(
        'absolute top-full mt-2 w-60 overflow-hidden rounded-md border border-hidra-border bg-hidra-panel shadow-lg shadow-black/40',
        contentAlign[align],
        'data-[state=open]:animate-nav-in data-[state=closed]:animate-nav-out',
        className,
      )}
      {...props}
    />
  )
}

const itemLayout =
  'flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm outline-none transition-colors'

/* Dropdown rows light up green on hover and on keyboard focus, matching the
 * option highlight in `components/Select`. `danger` keeps its own red tint:
 * a destructive row shouldn't read as the affirmative colour. */
const itemTone = {
  default:
    'text-hidra-text hover:bg-hidra-green-bg hover:text-hidra-green focus-visible:bg-hidra-green-bg focus-visible:text-hidra-green',
  active: 'text-hidra-green hover:bg-hidra-green-bg focus-visible:bg-hidra-green-bg',
  danger: 'text-hidra-red hover:bg-hidra-red-bg focus-visible:bg-hidra-red-bg',
} as const

interface NavigationMenuLinkProps extends ComponentProps<typeof NavigationMenuPrimitive.Link> {
  /** `'item'` for a dropdown row, `'trigger'` for a top-level link that should
   *  match the look of a `NavigationMenuTrigger` (e.g. a Home item with no
   *  submenu). */
  variant?: 'item' | 'trigger'
  /** A destructive row (e.g. sign out) — takes precedence over `active`. */
  tone?: 'danger'
}

export function NavigationMenuLink({
  className,
  variant = 'item',
  tone,
  active,
  ...props
}: NavigationMenuLinkProps) {
  const resolvedTone = tone ?? (active ? 'active' : 'default')
  return (
    <NavigationMenuPrimitive.Link
      active={active}
      className={cn(
        variant === 'trigger'
          ? cn(triggerBase, triggerTone[active ? 'active' : 'default'])
          : cn(itemLayout, itemTone[resolvedTone]),
        className,
      )}
      {...props}
    />
  )
}
