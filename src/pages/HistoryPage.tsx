import { Fragment, useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, History as HistoryIcon } from 'lucide-react'
import { locale, t } from '../i18n'
import { useTestStore } from '../store/testStore'
import { StatusBadge } from '../components/StatusBadge'
import { Card } from '../components/ui'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function HistoryPage() {
  const history = useTestStore((s) => s.history)
  const historyLoaded = useTestStore((s) => s.historyLoaded)
  const fetchHistory = useTestStore((s) => s.fetchHistory)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    if (!historyLoaded) fetchHistory()
  }, [historyLoaded, fetchHistory])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold text-hidra-text">
          <HistoryIcon className="text-hidra-green" size={22} />
          {t('history.title')}
        </h1>
        <p className="mt-1 text-sm text-hidra-text-dim">{t('history.subtitle')}</p>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hidra-border-soft text-xs uppercase tracking-wide text-hidra-text-muted">
                <th className="px-5 py-3 font-medium">{t('history.column.date')}</th>
                <th className="px-5 py-3 font-medium">{t('history.column.targetUrl')}</th>
                <th className="px-5 py-3 font-medium">{t('history.column.vus')}</th>
                <th className="px-5 py-3 font-medium">{t('history.column.maxTps')}</th>
                <th className="px-5 py-3 font-medium">{t('history.column.avgP90')}</th>
                <th className="px-5 py-3 font-medium">{t('history.column.status')}</th>
                <th className="px-5 py-3 font-medium text-right">{t('history.column.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry) => {
                const expanded = expandedId === entry.testId
                return (
                  <Fragment key={entry.testId}>
                    <tr className="border-b border-hidra-border-soft last:border-0 hover:bg-hidra-panel-alt">
                      <td className="whitespace-nowrap px-5 py-3 text-hidra-text-dim">
                        {formatDate(entry.date)}
                      </td>
                      <td className="max-w-xs truncate px-5 py-3 font-mono text-xs text-hidra-text">
                        {entry.targetUrl}
                      </td>
                      <td className="px-5 py-3 font-mono text-hidra-text-dim">
                        {entry.vus.toLocaleString(locale)}
                      </td>
                      <td className="px-5 py-3 font-mono text-hidra-green">
                        {entry.maxTps.toLocaleString(locale)}
                      </td>
                      <td className="px-5 py-3 font-mono text-hidra-text-dim">{entry.avgP90}ms</td>
                      <td className="px-5 py-3">
                        <StatusBadge status={entry.status} />
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setExpandedId(expanded ? null : entry.testId)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-hidra-text-dim hover:text-hidra-green"
                        >
                          {t('history.viewDetails')}
                          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="border-b border-hidra-border-soft bg-hidra-panel-alt/60 last:border-0">
                        <td colSpan={7} className="px-5 py-4">
                          <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-xs sm:grid-cols-4">
                            <div>
                              <div className="text-hidra-text-muted">{t('history.detail.testId')}</div>
                              <div className="text-hidra-text">{entry.testId}</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">{t('history.detail.target')}</div>
                              <div className="text-hidra-text">{entry.targetUrl}</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">{t('history.detail.peakThroughput')}</div>
                              <div className="text-hidra-green">{entry.maxTps} req/s</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">{t('history.detail.avgP90')}</div>
                              <div className="text-hidra-text">{entry.avgP90}ms</div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>

        {historyLoaded && history.length === 0 && (
          <div className="px-5 py-12 text-center text-sm text-hidra-text-dim">
            {t('history.empty')}
          </div>
        )}
        {!historyLoaded && (
          <div className="px-5 py-12 text-center text-sm text-hidra-text-dim">{t('history.loading')}</div>
        )}
      </Card>
    </div>
  )
}
