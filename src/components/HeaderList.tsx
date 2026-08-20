import type { HeaderKV } from '../api/types'
import { t } from '../i18n'
import { KeyValueList } from './KeyValueList'

interface HeaderListProps {
  headers: HeaderKV[]
  onChange: (headers: HeaderKV[]) => void
}

export function HeaderList({ headers, onChange }: HeaderListProps) {
  return (
    <KeyValueList
      title={t('setup.customHeaders')}
      items={headers}
      onChange={onChange}
      keyPlaceholder={t('setup.headerNamePlaceholder')}
      valuePlaceholder={t('setup.headerValuePlaceholder')}
      addLabel={t('setup.addHeader')}
      removeLabel={t('setup.removeHeader')}
      enabledLabel={t('setup.enableHeader')}
      searchPlaceholder={t('setup.searchHeaders')}
      bulkPlaceholder={t('setup.bulkPlaceholderHeaders')}
      deleteAllLabel={t('setup.deleteAllHeaders')}
      deleteAllConfirmLabel={t('setup.deleteAllHeadersConfirm')}
    />
  )
}
