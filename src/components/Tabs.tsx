import type { ReactNode } from 'react'
import clsx from 'clsx'

export interface TabDef<T extends string> {
  value: T
  label: string
  icon?: ReactNode
  hasError?: boolean
}

interface TabsProps<T extends string> {
  tabs: TabDef<T>[]
  value: T
  onChange: (value: T) => void
  /** 'underline' (default) for request-detail sub-tabs; 'solid' for the card's top-level section switcher. */
  variant?: 'underline' | 'solid'
}

/** Horizontal tab bar, in the style of Insomnia/Bruno's request panel. */
export function Tabs<T extends string>({ tabs, value, onChange, variant = 'underline' }: TabsProps<T>) {
  const solid = variant === 'solid'

  return (
    <div
      role="tablist"
      className={clsx(
        'scrollbar-none flex shrink-0 gap-1 overflow-x-auto border-b border-hidra-border-soft',
        solid ? 'p-1.5' : 'px-2',
      )}
    >
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={clsx(
              'relative flex shrink-0 items-center gap-1.5 font-medium transition-colors',
              solid
                ? clsx(
                    'rounded-md px-3.5 py-2 text-sm',
                    active
                      ? 'bg-hidra-green-bg text-hidra-green'
                      : 'text-hidra-text-dim hover:bg-hidra-panel-alt hover:text-hidra-text',
                  )
                : clsx(
                    'px-3 py-2.5 text-xs',
                    active ? 'text-hidra-green' : 'text-hidra-text-dim hover:text-hidra-text',
                  ),
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.hasError && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-hidra-red" />}
            {active && !solid && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-hidra-green" />
            )}
          </button>
        )
      })}
    </div>
  )
}
