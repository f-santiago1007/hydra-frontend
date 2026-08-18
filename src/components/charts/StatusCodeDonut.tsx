import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { StatusCodeBreakdown } from '../../api/types'
import { locale, t } from '../../i18n'

const COLORS: Record<keyof StatusCodeBreakdown, string> = {
  '2xx': '#39ff14',
  '4xx': '#ffb020',
  '5xx': '#ff2b45',
}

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
      <ResponsiveContainer width="100%" height={220}>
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
              <Cell key={entry.name} fill={COLORS[entry.name as keyof StatusCodeBreakdown]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#10151c',
              border: '1px solid #1e2733',
              borderRadius: 6,
              fontSize: 12,
            }}
            itemStyle={{ color: '#d3dce6' }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg font-bold text-hidra-text">{total.toLocaleString(locale)}</span>
        <span className="text-[10px] uppercase tracking-wide text-hidra-text-muted">{t('dashboard.requests')}</span>
      </div>
      <div className="mt-2 flex justify-center gap-4 text-xs">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: COLORS[entry.name as keyof StatusCodeBreakdown] }}
            />
            <span className="text-hidra-text-dim">{entry.name}</span>
            <span className="font-mono text-hidra-text-muted">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
