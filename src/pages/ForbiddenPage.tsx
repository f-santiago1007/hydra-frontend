import { t } from '../i18n'
import { ErrorScene } from '../components/ErrorScene'

export function ForbiddenPage() {
  return (
    <ErrorScene
      code="403"
      tone="red"
      title={t('error403.title')}
      description={t('error403.description')}
    />
  )
}
