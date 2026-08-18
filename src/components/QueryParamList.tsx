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
      items={params}
      onChange={onChange}
      keyPlaceholder={t('setup.paramNamePlaceholder')}
      valuePlaceholder={t('setup.paramValuePlaceholder')}
      addLabel={t('setup.addParam')}
      removeLabel={t('setup.removeParam')}
      searchPlaceholder={t('setup.searchParams')}
      bulkPlaceholder={t('setup.bulkPlaceholderParams')}
    />
  )
}
