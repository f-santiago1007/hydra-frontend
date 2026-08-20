import * as SliderPrimitive from '@radix-ui/react-slider'
import { useMemo, type ComponentProps } from 'react'
import { cn } from '../../lib/utils'

export function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabel,
  ...props
}: ComponentProps<typeof SliderPrimitive.Root> & {
  /** Accessible name for the thumb — the element that actually carries `role="slider"`. */
  thumbLabel?: string
}) {
  // One thumb per value, so the same component covers range sliders too.
  const thumbCount = useMemo(() => {
    if (Array.isArray(value)) return value.length
    if (Array.isArray(defaultValue)) return defaultValue.length
    return 1
  }, [value, defaultValue])

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none select-none items-center py-2 data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-hidra-panel-alt ring-1 ring-inset ring-hidra-border"
      >
        <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-hidra-green-solid" />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }, (_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={thumbLabel}
          data-slot="slider-thumb"
          className={cn(
            'block size-4 shrink-0 rounded-full bg-hidra-green shadow-[0_0_0_1px_var(--color-hidra-green-dim),0_0_8px_rgba(57,255,20,0.35)]',
            'transition-shadow outline-none',
            'hover:shadow-[0_0_0_4px_var(--color-hidra-green-bg),0_0_14px_rgba(57,255,20,0.6)]',
            'focus-visible:shadow-[0_0_0_4px_var(--color-hidra-green-bg),0_0_14px_rgba(57,255,20,0.6)]',
            'disabled:pointer-events-none',
          )}
        />
      ))}
    </SliderPrimitive.Root>
  )
}
