import { createContext, useContext, useId, useMemo } from 'react'
import type { ComponentProps, ComponentType, ReactNode } from 'react'
import * as RechartsPrimitive from 'recharts'
import { cn } from '../../lib/utils'

export type ChartConfig = Record<
  string,
  {
    label?: ReactNode
    icon?: ComponentType<{ className?: string }>
    color?: string
  }
>

interface ChartContextValue {
  config: ChartConfig
}

const ChartContext = createContext<ChartContextValue | null>(null)

function useChart() {
  const context = useContext(ChartContext)
  if (!context) throw new Error('Chart components must be used within a <ChartContainer />')
  return context
}

export function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: Omit<ComponentProps<'div'>, 'children'> & {
  config: ChartConfig
  children: ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children']
}) {
  const uniqueId = useId()
  const chartId = `chart-${(id ?? uniqueId).replace(/:/g, '')}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={cn(
          "w-full text-xs [&_.recharts-cartesian-axis-tick_text]:fill-hidra-text-muted [&_.recharts-cartesian-grid_line]:stroke-hidra-border-soft [&_.recharts-curve.recharts-tooltip-cursor]:stroke-hidra-border [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-none",
          className,
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(([, cfg]) => cfg.color)
  if (!colorConfig.length) return null

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `[data-chart=${id}] {\n${colorConfig
          .map(([key, cfg]) => `  --color-${key}: ${cfg.color};`)
          .join('\n')}\n}`,
      }}
    />
  )
}

export const ChartTooltip = RechartsPrimitive.Tooltip

interface TooltipPayloadItem {
  dataKey?: string | number
  name?: string | number
  value?: number | string
  color?: string
  payload?: Record<string, unknown>
}

interface ChartTooltipContentProps extends ComponentProps<'div'> {
  active?: boolean
  payload?: readonly TooltipPayloadItem[]
  label?: string | number
  hideLabel?: boolean
  hideIndicator?: boolean
  indicator?: 'line' | 'dot' | 'dashed'
  nameKey?: string
  labelKey?: string
  unit?: string
}

export function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = 'dot',
  hideLabel = false,
  hideIndicator = false,
  label,
  nameKey,
  labelKey,
  unit = '',
}: ChartTooltipContentProps) {
  const { config } = useChart()

  const tooltipLabel = useMemo(() => {
    if (hideLabel || !payload?.length) return null
    const [item] = payload
    const key = labelKey ?? String(item?.dataKey ?? item?.name ?? '')
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value = !labelKey && typeof label === 'string' ? (config[label]?.label ?? label) : itemConfig?.label
    if (!value) return null
    return <div className="font-mono text-hidra-text-muted">{value}</div>
  }, [label, payload, hideLabel, config, labelKey])

  if (!active || !payload?.length) return null

  return (
    <div
      className={cn(
        'grid min-w-[9rem] gap-1.5 rounded-md border border-hidra-border bg-hidra-panel-alt px-3 py-2 text-xs shadow-lg',
        className,
      )}
    >
      {tooltipLabel}
      <div className="grid gap-1">
        {payload.map((item, index) => {
          const key = nameKey ?? String(item.name ?? item.dataKey ?? 'value')
          const itemConfig = getPayloadConfigFromPayload(config, item, key)
          const indicatorColor = item.color ?? (item.payload?.fill as string | undefined)

          return (
            <div key={item.dataKey ?? index} className="flex items-center gap-2 font-mono">
              {!hideIndicator && (
                <span
                  className={cn('shrink-0 rounded-[2px]', {
                    'h-2 w-2': indicator === 'dot',
                    'h-1 w-3': indicator === 'line',
                    'w-0 border-[1.5px] border-dashed bg-transparent': indicator === 'dashed',
                  })}
                  style={{
                    backgroundColor: indicator !== 'dashed' ? indicatorColor : undefined,
                    borderColor: indicatorColor,
                  }}
                />
              )}
              <span className="text-hidra-text-dim">{itemConfig?.label ?? item.name}:</span>
              <span className="font-semibold text-hidra-text">
                {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                {unit}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const ChartLegend = RechartsPrimitive.Legend

interface ChartLegendContentProps extends ComponentProps<'div'> {
  payload?: readonly { value?: string | number; dataKey?: string | number; color?: string }[]
  verticalAlign?: 'top' | 'bottom'
  nameKey?: string
}

export function ChartLegendContent({ className, payload, verticalAlign = 'bottom', nameKey }: ChartLegendContentProps) {
  const { config } = useChart()
  if (!payload?.length) return null

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-4',
        verticalAlign === 'top' ? 'pb-3' : 'pt-3',
        className,
      )}
    >
      {payload.map((item) => {
        const key = nameKey ?? String(item.dataKey ?? item.value ?? 'value')
        const itemConfig = getPayloadConfigFromPayload(config, item, key)
        return (
          <div key={String(item.value)} className="flex items-center gap-1.5 text-xs text-hidra-text-dim">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            {itemConfig?.label ?? item.value}
          </div>
        )
      })}
    </div>
  )
}

function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== 'object' || payload === null) return undefined
  const record = payload as Record<string, unknown>
  const nested =
    'payload' in record && typeof record.payload === 'object' && record.payload !== null
      ? (record.payload as Record<string, unknown>)
      : undefined

  let configKey = key
  if (typeof record[key] === 'string') {
    configKey = record[key] as string
  } else if (nested && typeof nested[key] === 'string') {
    configKey = nested[key] as string
  }

  return configKey in config ? config[configKey] : config[key]
}
