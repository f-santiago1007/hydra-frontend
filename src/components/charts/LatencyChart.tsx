import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import type { LatencyPoint } from '../../api/types'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart'

const chartConfig = {
  p90: {
    label: 'P90',
    color: 'var(--color-chart-2)',
  },
  p99: {
    label: 'P99',
    color: 'var(--color-chart-3)',
  },
} satisfies ChartConfig

export function LatencyChart({ data }: { data: LatencyPoint[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[220px]">
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid stroke="var(--color-hidra-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="t"
          tickFormatter={(t) => `${t}s`}
          stroke="var(--color-hidra-text-muted)"
          tick={{ fontSize: 11, fill: 'var(--color-hidra-text-dim)' }}
          tickLine={false}
          axisLine={{ stroke: 'var(--color-hidra-border)' }}
        />
        <YAxis
          stroke="var(--color-hidra-text-muted)"
          tick={{ fontSize: 11, fill: 'var(--color-hidra-text-dim)' }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <ChartTooltip content={<ChartTooltipContent unit="ms" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          type="monotone"
          dataKey="p90"
          name="P90"
          stroke="var(--color-p90)"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Line
          type="monotone"
          dataKey="p99"
          name="P99"
          stroke="var(--color-p99)"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ChartContainer>
  )
}
