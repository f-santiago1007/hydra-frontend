interface ChartTooltipProps {
  active?: boolean
  label?: string | number
  unit?: string
  payload?: { name: string; value: number; color: string }[]
}

export function ChartTooltip({ active, label, unit = '', payload }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-mono text-hidra-text-muted">{label}s</div>
      {payload.map((item) => (
        <div key={item.name} className="flex items-center gap-2 font-mono">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
          <span className="text-hidra-text-dim">{item.name}:</span>
          <span className="font-semibold text-hidra-text">
            {item.value}
            {unit}
          </span>
        </div>
      ))}
    </div>
  )
}
