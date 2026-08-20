import type { QueryParamKV } from '../api/types'
import { t } from '../i18n'
import { KeyValueList } from './KeyValueList'

interface QueryParamListProps {
  params: QueryParamKV[]
  onChange: (params: QueryParamKV[]) => void
}

export function QueryParamList({ params, onChange }: QueryParamListProps) {
  return (
    <KeyValueList
      title={t('setup.queryParams')}
      items={params}
      onChange={onChange}
      keyPlaceholder={t('setup.paramNamePlaceholder')}
      valuePlaceholder={t('setup.paramValuePlaceholder')}
      addLabel={t('setup.addParam')}
      removeLabel={t('setup.removeParam')}
      enabledLabel={t('setup.enableParam')}
      searchPlaceholder={t('setup.searchParams')}
      bulkPlaceholder={t('setup.bulkPlaceholderParams')}
      deleteAllLabel={t('setup.deleteAllParams')}
      deleteAllConfirmLabel={t('setup.deleteAllParamsConfirm')}
    />
  )
}
