import { Plus, Trash2 } from 'lucide-react'
import type { HeaderKV } from '../api/types'
import { inputClass } from './ui'

interface HeaderListProps {
  headers: HeaderKV[]
  onChange: (headers: HeaderKV[]) => void
}

export function HeaderList({ headers, onChange }: HeaderListProps) {
  const update = (id: string, patch: Partial<HeaderKV>) => {
    onChange(headers.map((h) => (h.id === id ? { ...h, ...patch } : h)))
  }

  const remove = (id: string) => {
    onChange(headers.filter((h) => h.id !== id))
  }

  const add = () => {
    onChange([...headers, { id: crypto.randomUUID(), key: '', value: '' }])
  }

  return (
    <div className="space-y-2">
      {headers.map((header) => (
        <div key={header.id} className="flex items-center gap-2">
          <input
            className={inputClass}
            placeholder="Header-Name"
            value={header.key}
            onChange={(e) => update(header.id, { key: e.target.value })}
          />
          <input
            className={inputClass}
            placeholder="value"
            value={header.value}
            onChange={(e) => update(header.id, { value: e.target.value })}
          />
          <button
            type="button"
            onClick={() => remove(header.id)}
            className="shrink-0 rounded-md p-2 text-hidra-text-muted transition-colors hover:bg-hidra-red-bg hover:text-hidra-red"
            aria-label="Remove header"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="flex items-center gap-1.5 rounded-md border border-dashed border-hidra-border px-3 py-1.5 text-xs font-medium text-hidra-text-dim transition-colors hover:border-hidra-green-dim hover:text-hidra-green"
      >
        <Plus size={14} />
        Add header
      </button>
    </div>
  )
}
