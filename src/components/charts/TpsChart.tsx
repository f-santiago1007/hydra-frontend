import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import type { TpsPoint } from '../../api/types'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart'

const chartConfig = {
  tps: {
    label: 'TPS',
    color: 'var(--color-chart-1)',
  },
} satisfies ChartConfig

export function TpsChart({ data }: { data: TpsPoint[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[220px]">
      <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="tpsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-tps)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-tps)" stopOpacity={0} />
          </linearGradient>
        </defs>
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
        <ChartTooltip content={<ChartTooltipContent unit=" req/s" />} />
        <Area
          type="monotone"
          dataKey="tps"
          name="TPS"
          stroke="var(--color-tps)"
          strokeWidth={2}
          fill="url(#tpsFill)"
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  )
}
