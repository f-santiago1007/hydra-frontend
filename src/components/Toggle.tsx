import clsx from 'clsx'

interface ToggleProps<T extends string> {
  options: { value: T; label: string; description?: string }[]
  value: T
  onChange: (value: T) => void
}

export function Toggle<T extends string>({ options, value, onChange }: ToggleProps<T>) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={clsx(
              'rounded-md border px-4 py-3 text-left transition-colors',
              active
                ? 'border-hidra-green-dim bg-hidra-green-bg text-hidra-green'
                : 'border-hidra-border bg-hidra-panel-alt text-hidra-text-dim hover:border-hidra-text-muted',
            )}
          >
            <div className="text-sm font-semibold">{opt.label}</div>
            {opt.description && (
              <div className="mt-0.5 text-xs opacity-80">{opt.description}</div>
            )}
          </button>
        )
      })}
    </div>
  )
}
