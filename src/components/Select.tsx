import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { Check, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

interface SelectOption<T extends string> {
  value: T
  label: string
}

interface SelectProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: SelectOption<T>[]
  id?: string
  buttonClassName?: string
}

/** Listbox-based select, styled after Tailwind's dropdown/select-menu component. */
export function Select<T extends string>({ value, onChange, options, id, buttonClassName }: SelectProps<T>) {
  const selected = options.find((o) => o.value === value)

  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative">
        <ListboxButton
          id={id}
          className={clsx(
            'grid w-full cursor-pointer grid-cols-1 rounded-md border border-hidra-border bg-hidra-panel-alt py-2 pr-9 pl-3 text-left text-sm text-hidra-text',
            'focus:border-hidra-green-dim focus:ring-1 focus:ring-hidra-green-dim focus:outline-none',
            'transition-colors',
            buttonClassName,
          )}
        >
          <span className="col-start-1 row-start-1 truncate pr-6">{selected?.label}</span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 self-center justify-self-end text-hidra-text-dim"
          />
        </ListboxButton>

        <ListboxOptions
          transition
          className={clsx(
            'absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-hidra-border bg-hidra-panel py-1 text-sm shadow-lg',
            'focus:outline-none',
            'origin-top transition duration-100 ease-out data-closed:scale-95 data-closed:opacity-0',
          )}
        >
          {options.map((opt) => (
            <ListboxOption
              key={opt.value}
              value={opt.value}
              className="group relative cursor-pointer py-2 pr-9 pl-3 text-hidra-text select-none data-focus:bg-hidra-green-bg data-focus:text-hidra-green"
            >
              <span className="block truncate group-data-selected:font-semibold group-data-selected:text-hidra-green">
                {opt.label}
              </span>
              <span className="absolute inset-y-0 right-0 hidden items-center pr-3 text-hidra-green group-data-selected:flex">
                <Check size={16} aria-hidden="true" />
              </span>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
