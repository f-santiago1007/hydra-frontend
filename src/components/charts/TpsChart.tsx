import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TpsPoint } from '../../api/types'
import { ChartTooltip } from './ChartTooltip'

export function TpsChart({ data }: { data: TpsPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="tpsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#39ff14" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#39ff14" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#1e2733" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="t"
          tickFormatter={(t) => `${t}s`}
          stroke="#46525f"
          tick={{ fontSize: 11, fill: '#6b7887' }}
          tickLine={false}
          axisLine={{ stroke: '#1e2733' }}
        />
        <YAxis
          stroke="#46525f"
          tick={{ fontSize: 11, fill: '#6b7887' }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip content={<ChartTooltip unit=" req/s" />} />
        <Area
          type="monotone"
          dataKey="tps"
          name="TPS"
          stroke="#39ff14"
          strokeWidth={2}
          fill="url(#tpsFill)"
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
