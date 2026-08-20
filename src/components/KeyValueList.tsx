import { useState } from 'react'
import { Plus, Search, Trash2 } from 'lucide-react'
import clsx from 'clsx'
import { t } from '../i18n'
import { MAX_INPUT_LENGTH } from '../constants'
import { inputClass } from './ui'

/** Rows above this count get a search box to filter the (potentially long, scrolled) list. */
const SEARCH_THRESHOLD = 6

export interface KeyValueItem {
  id: string
  key: string
  value: string
  enabled: boolean
}

interface KeyValueListProps {
  title: string
  items: KeyValueItem[]
  onChange: (items: KeyValueItem[]) => void
  keyPlaceholder: string
  valuePlaceholder: string
  addLabel: string
  removeLabel: string
  enabledLabel: string
  searchPlaceholder: string
  bulkPlaceholder: string
  deleteAllLabel: string
  deleteAllConfirmLabel: string
}

/** `Key: value` per line, mirroring Insomnia/Bruno's bulk-edit format. Blank lines are ignored. */
function toBulkText(items: KeyValueItem[]): string {
  return items
    .filter((item) => item.key.trim() !== '' || item.value.trim() !== '')
    .map((item) => (item.value ? `${item.key}: ${item.value}` : item.key))
    .join('\n')
}

function fromBulkText(text: string): KeyValueItem[] {
  return text
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => {
      const colonIdx = line.indexOf(':')
      const key = colonIdx === -1 ? line.trim() : line.slice(0, colonIdx).trim()
      const value = colonIdx === -1 ? '' : line.slice(colonIdx + 1).trim()
      return { id: crypto.randomUUID(), key, value, enabled: true }
    })
}

export function KeyValueList({
  title,
  items,
  onChange,
  keyPlaceholder,
  valuePlaceholder,
  addLabel,
  removeLabel,
  enabledLabel,
  searchPlaceholder,
  bulkPlaceholder,
  deleteAllLabel,
  deleteAllConfirmLabel,
}: KeyValueListProps) {
  const [search, setSearch] = useState('')
  const [bulkMode, setBulkMode] = useState(false)
  const [bulkText, setBulkText] = useState('')
  const [confirmingDeleteAll, setConfirmingDeleteAll] = useState(false)

  const update = (id: string, patch: Partial<KeyValueItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  const add = () => {
    // Adding while a filter is active would insert a blank row that the filter immediately hides.
    setSearch('')
    onChange([...items, { id: crypto.randomUUID(), key: '', value: '', enabled: true }])
  }

  const removeAll = () => {
    setConfirmingDeleteAll(false)
    onChange([])
  }

  const enterBulkMode = () => {
    setBulkText(toBulkText(items))
    setBulkMode(true)
  }

  const handleBulkChange = (text: string) => {
    setBulkText(text)
    onChange(fromBulkText(text))
  }

  const showSearch = !bulkMode && items.length > SEARCH_THRESHOLD
  const query = search.trim().toLowerCase()
  const visible = query
    ? items.filter(
        (item) => item.key.toLowerCase().includes(query) || item.value.toLowerCase().includes(query),
      )
    : items

  return (
    <div className="space-y-4">
      <div className="relative flex items-center justify-between gap-2">
        {/* Plain, unpadded text so this row's height is driven only by the title,
            matching the plain `Label` used above Auth/Body's fields exactly. The
            action buttons are pulled out of flow (below) so their own padding
            can't stretch the row and throw off that alignment. */}
        <span className="shrink-0 text-xs font-medium text-hidra-text-dim">{title}</span>

        {showSearch && (
          <div className="relative flex-1">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-hidra-text-muted"
            />
            <input
              className={clsx(inputClass, 'pl-8')}
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}

        <div
          className={clsx(
            'flex shrink-0 items-center gap-3',
            showSearch ? 'ml-auto' : 'absolute top-1/2 right-0 -translate-y-1/2',
          )}
        >
          {confirmingDeleteAll ? (
            <>
              <span className="text-xs font-medium text-hidra-red">{deleteAllConfirmLabel}</span>
              <button
                type="button"
                onClick={removeAll}
                className="rounded-md bg-hidra-red px-3 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                {t('setup.deleteAllYes')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDeleteAll(false)}
                className="rounded-md border border-hidra-border px-3 py-1.5 text-xs font-medium text-hidra-text-dim hover:text-hidra-text"
              >
                {t('setup.deleteAllCancel')}
              </button>
            </>
          ) : (
            <>
              {!bulkMode && items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmingDeleteAll(true)}
                  className="text-xs font-medium text-hidra-text-dim transition-colors hover:text-hidra-red"
                >
                  {deleteAllLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => (bulkMode ? setBulkMode(false) : enterBulkMode())}
                className="text-xs font-medium text-hidra-text-dim transition-colors hover:text-hidra-green"
              >
                {bulkMode ? t('setup.formEdit') : t('setup.bulkEdit')}
              </button>
              {!bulkMode && (
                <button
                  type="button"
                  onClick={add}
                  className="flex items-center gap-1.5 rounded-md border border-dashed border-hidra-border px-3 py-1.5 text-xs font-medium text-hidra-text-dim transition-colors hover:border-hidra-green-dim hover:text-hidra-green"
                >
                  <Plus size={14} />
                  {addLabel}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {bulkMode ? (
        <textarea
          rows={8}
          spellCheck={false}
          className={clsx(inputClass, 'font-mono text-xs leading-relaxed')}
          placeholder={bulkPlaceholder}
          value={bulkText}
          onChange={(e) => handleBulkChange(e.target.value)}
        />
      ) : visible.length === 0 ? (
        <p className="py-2 text-center text-xs text-hidra-text-muted">
          {items.length === 0 ? t('setup.noItems') : t('setup.noResults')}
        </p>
      ) : (
        visible.map((item) => (
          <div key={item.id} className={clsx('flex items-center gap-2', !item.enabled && 'opacity-50')}>
            <input
              type="checkbox"
              checked={item.enabled}
              onChange={(e) => update(item.id, { enabled: e.target.checked })}
              aria-label={enabledLabel}
              className="h-3.5 w-3.5 shrink-0 rounded border-hidra-border bg-hidra-panel-alt accent-hidra-green"
            />
            <input
              className={inputClass}
              placeholder={keyPlaceholder}
              maxLength={MAX_INPUT_LENGTH}
              value={item.key}
              onChange={(e) => update(item.id, { key: e.target.value })}
            />
            <input
              className={inputClass}
              placeholder={valuePlaceholder}
              maxLength={MAX_INPUT_LENGTH}
              value={item.value}
              onChange={(e) => update(item.id, { value: e.target.value })}
            />
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="shrink-0 rounded-md p-2 text-hidra-text-muted transition-colors hover:bg-hidra-red-bg hover:text-hidra-red"
              aria-label={removeLabel}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))
      )}
    </div>
  )
}
