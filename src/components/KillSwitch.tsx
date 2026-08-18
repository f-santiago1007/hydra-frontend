import { useState } from 'react'
import { Skull } from 'lucide-react'
import clsx from 'clsx'
import { t } from '../i18n'

interface KillSwitchProps {
  onConfirm: () => void
  disabled?: boolean
  isAborting?: boolean
}

export function KillSwitch({ onConfirm, disabled, isAborting }: KillSwitchProps) {
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-hidra-red">{t('kill.confirm')}</span>
        <button
          type="button"
          onClick={() => {
            setConfirming(false)
            onConfirm()
          }}
          className="rounded-md bg-hidra-red px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
        >
          {t('kill.yes')}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="rounded-md border border-hidra-border px-3 py-2 text-xs font-medium text-hidra-text-dim hover:text-hidra-text"
        >
          {t('kill.cancel')}
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => setConfirming(true)}
      className={clsx(
        'flex items-center gap-2 rounded-md bg-hidra-red px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-hidra-red/20',
        'transition-transform hover:scale-[1.03] active:scale-[0.98]',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100',
      )}
    >
      <Skull size={16} />
      {isAborting ? t('kill.aborting') : t('kill.abort')}
    </button>
  )
}
