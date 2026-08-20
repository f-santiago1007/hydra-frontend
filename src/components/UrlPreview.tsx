import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { QueryParamKV } from '../api/types'
import { t } from '../i18n'
import { Label } from './ui'

const COPIED_FEEDBACK_MS = 1_500

/** Appends non-empty query params to the URL, URL-encoding both sides. */
export function buildPreviewUrl(targetUrl: string, queryParams: QueryParamKV[]): string {
  const pairs = queryParams.filter((p) => p.enabled && p.key.trim() !== '')
  if (pairs.length === 0) return targetUrl

  const query = pairs
    .map((p) => `${encodeURIComponent(p.key.trim())}=${encodeURIComponent(p.value)}`)
    .join('&')
  const separator = targetUrl.includes('?') ? '&' : '?'
  return `${targetUrl}${separator}${query}`
}

export function UrlPreview({
  targetUrl,
  queryParams,
}: {
  targetUrl: string
  queryParams: QueryParamKV[]
}) {
  const [copied, setCopied] = useState(false)
  const preview = buildPreviewUrl(targetUrl, queryParams)

  const handleCopy = async () => {
    if (!preview) return
    try {
      await navigator.clipboard.writeText(preview)
      setCopied(true)
      window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS)
    } catch {
      // Clipboard API unavailable (permissions, insecure context) — nothing safe to fall back to.
    }
  }

  return (
    <div>
      <Label>{t('setup.urlPreview')}</Label>
      <div className="flex items-center gap-1 rounded-md border border-hidra-border bg-hidra-panel-alt py-1 pr-1.5 pl-3">
        <div className="flex-1 overflow-x-auto py-1 font-mono text-xs whitespace-nowrap text-hidra-text-dim">
          {preview || <span className="text-hidra-text-muted">{t('setup.urlPreviewEmpty')}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!preview}
          title={copied ? t('setup.copied') : t('setup.copyUrl')}
          aria-label={copied ? t('setup.copied') : t('setup.copyUrl')}
          className="shrink-0 rounded-md p-1.5 text-hidra-text-muted transition-colors hover:bg-hidra-green-bg hover:text-hidra-green disabled:cursor-not-allowed disabled:opacity-40"
        >
          {copied ? <Check size={14} className="text-hidra-green" /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  )
}
