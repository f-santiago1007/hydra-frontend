import { Cell, Pie, PieChart } from 'recharts'
import type { StatusCodeBreakdown } from '../../api/types'
import { locale, t } from '../../i18n'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart'

const chartConfig = {
  '2xx': { label: '2xx', color: 'var(--color-chart-1)' },
  '4xx': { label: '4xx', color: 'var(--color-chart-3)' },
  '5xx': { label: '5xx', color: 'var(--color-chart-4)' },
} satisfies ChartConfig

export function StatusCodeDonut({ data }: { data: StatusCodeBreakdown }) {
  const total = data['2xx'] + data['4xx'] + data['5xx']
  const chartData = (Object.keys(data) as (keyof StatusCodeBreakdown)[]).map((key) => ({
    name: key,
    value: data[key],
  }))

  if (total === 0) {
    return (
      <div className="flex h-[220px] items-center justify-center text-xs text-hidra-text-muted">
        {t('dashboard.awaitingResponses')}
      </div>
    )
  }

  return (
    <div className="relative">
      <ChartContainer config={chartConfig} className="h-[220px]">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
            isAnimationActive={false}
            stroke="none"
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={`var(--color-${entry.name})`} />
            ))}
          </Pie>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        </PieChart>
      </ChartContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg font-bold text-hidra-text">{total.toLocaleString(locale)}</span>
        <span className="text-[10px] uppercase tracking-wide text-hidra-text-muted">{t('dashboard.requests')}</span>
      </div>
      <div className="mt-2 flex justify-center gap-4 text-xs">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: `var(--color-${entry.name})` }}
            />
            <span className="text-hidra-text-dim">{entry.name}</span>
            <span className="font-mono text-hidra-text-muted">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
