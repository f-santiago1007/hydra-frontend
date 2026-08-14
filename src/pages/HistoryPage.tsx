import { Fragment, useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, History as HistoryIcon } from 'lucide-react'
import { useTestStore } from '../store/testStore'
import { StatusBadge } from '../components/StatusBadge'
import { Card } from '../components/ui'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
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
          Test History
        </h1>
        <p className="mt-1 text-sm text-hidra-text-dim">Past strikes and their results.</p>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-hidra-border-soft text-xs uppercase tracking-wide text-hidra-text-muted">
                <th className="px-5 py-3 font-medium">Date / Time</th>
                <th className="px-5 py-3 font-medium">Target URL</th>
                <th className="px-5 py-3 font-medium">VUs</th>
                <th className="px-5 py-3 font-medium">Max TPS</th>
                <th className="px-5 py-3 font-medium">Avg P90</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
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
                        {entry.vus.toLocaleString()}
                      </td>
                      <td className="px-5 py-3 font-mono text-hidra-green">
                        {entry.maxTps.toLocaleString()}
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
                          View Details
                          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="border-b border-hidra-border-soft bg-hidra-panel-alt/60 last:border-0">
                        <td colSpan={7} className="px-5 py-4">
                          <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-xs sm:grid-cols-4">
                            <div>
                              <div className="text-hidra-text-muted">Test ID</div>
                              <div className="text-hidra-text">{entry.testId}</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">Target</div>
                              <div className="text-hidra-text">{entry.targetUrl}</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">Peak Throughput</div>
                              <div className="text-hidra-green">{entry.maxTps} req/s</div>
                            </div>
                            <div>
                              <div className="text-hidra-text-muted">Avg P90 Latency</div>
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
            No tests have been run yet.
          </div>
        )}
        {!historyLoaded && (
          <div className="px-5 py-12 text-center text-sm text-hidra-text-dim">Loading history...</div>
        )}
      </Card>
    </div>
  )
}
