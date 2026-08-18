import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Crosshair, Gauge, Percent, Zap } from 'lucide-react'
import clsx from 'clsx'
import { locale, t } from '../i18n'
import { useTestStore } from '../store/testStore'
import { StatusBadge } from '../components/StatusBadge'
import { MetricCard } from '../components/MetricCard'
import { KillSwitch } from '../components/KillSwitch'
import { LiveLogs } from '../components/LiveLogs'
import { TpsChart } from '../components/charts/TpsChart'
import { LatencyChart } from '../components/charts/LatencyChart'
import { StatusCodeDonut } from '../components/charts/StatusCodeDonut'
import { Card, CardHeader, btnPrimary } from '../components/ui'

export function DashboardPage() {
  const testId = useTestStore((s) => s.testId)
  const status = useTestStore((s) => s.status)
  const metrics = useTestStore((s) => s.metrics)
  const config = useTestStore((s) => s.config)
  const isAborting = useTestStore((s) => s.isAborting)
  const abortTest = useTestStore((s) => s.abortTest)
  const fetchHistory = useTestStore((s) => s.fetchHistory)

  useEffect(() => {
    if (status === 'COMPLETED' || status === 'ABORTED') {
      fetchHistory()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  if (!testId) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-center">
        <Crosshair size={40} className="mb-4 text-hidra-text-muted" />
        <h1 className="text-lg font-semibold text-hidra-text">{t('dashboard.empty.title')}</h1>
        <p className="mt-1 max-w-sm text-sm text-hidra-text-dim">
          {t('dashboard.empty.description')}
        </p>
        <Link to="/setup" className={clsx(btnPrimary, 'mt-5')}>
          {t('dashboard.empty.cta')}
        </Link>
      </div>
    )
  }

  const isLive = status === 'PENDING' || status === 'RUNNING'
  const errorTone = metrics && metrics.errorRate > 2 ? 'red' : 'neutral'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-hidra-text">{t('dashboard.title')}</h1>
            <StatusBadge status={status === 'IDLE' ? 'PENDING' : status} />
          </div>
          <p className="mt-1 font-mono text-xs text-hidra-text-muted">
            {testId} &middot; {config.method} {metrics?.targetUrl ?? config.targetUrl} &middot;{' '}
            {config.vus.toLocaleString(locale)} VUs
          </p>
        </div>
        <KillSwitch onConfirm={abortTest} disabled={!isLive} isAborting={isAborting} />
      </div>

      {status === 'PENDING' && (
        <div className="flex items-center gap-2 rounded-md border border-hidra-amber/30 bg-hidra-amber/10 px-4 py-3 text-sm text-hidra-amber">
          <AlertTriangle size={16} />
          {t('dashboard.provisioning')}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label={t('dashboard.metric.tps')}
          value={metrics?.currentTps ?? 0}
          unit="req/s"
          icon={<Zap size={16} />}
          tone="green"
        />
        <MetricCard
          label={t('dashboard.metric.p90')}
          value={metrics?.p90 ?? 0}
          unit="ms"
          icon={<Gauge size={16} />}
        />
        <MetricCard
          label={t('dashboard.metric.p99')}
          value={metrics?.p99 ?? 0}
          unit="ms"
          icon={<Gauge size={16} />}
        />
        <MetricCard
          label={t('dashboard.metric.errorRate')}
          value={metrics?.errorRate ?? 0}
          unit="%"
          icon={<Percent size={16} />}
          tone={errorTone}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title={t('dashboard.chart.throughput')} subtitle={t('dashboard.chart.throughputSubtitle')} />
          <div className="p-4">
            <TpsChart data={metrics?.tpsSeries ?? []} />
          </div>
        </Card>
        <Card>
          <CardHeader title={t('dashboard.chart.latency')} subtitle={t('dashboard.chart.latencySubtitle')} />
          <div className="p-4">
            <LatencyChart data={metrics?.latencySeries ?? []} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr]">
        <Card>
          <CardHeader title={t('dashboard.chart.statusCodes')} subtitle={t('dashboard.chart.statusCodesSubtitle')} />
          <div className="p-4">
            <StatusCodeDonut data={metrics?.statusCodes ?? { '2xx': 0, '4xx': 0, '5xx': 0 }} />
          </div>
        </Card>
        <LiveLogs logs={metrics?.logs ?? []} />
      </div>
    </div>
  )
}
