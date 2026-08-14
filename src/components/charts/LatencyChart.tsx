import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { LatencyPoint } from '../../api/types'
import { ChartTooltip } from './ChartTooltip'

export function LatencyChart({ data }: { data: LatencyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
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
        <Tooltip content={<ChartTooltip unit="ms" />} />
        <Legend wrapperStyle={{ fontSize: 11, color: '#6b7887' }} iconSize={8} />
        <Line
          type="monotone"
          dataKey="p90"
          name="P90"
          stroke="#2fd4ff"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
        <Line
          type="monotone"
          dataKey="p99"
          name="P99"
          stroke="#ffb020"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
