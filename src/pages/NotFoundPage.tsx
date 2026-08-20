import { t } from '../i18n'
import { ErrorScene } from '../components/ErrorScene'

export function NotFoundPage() {
  return (
    <ErrorScene
      code="404"
      tone="green"
      title={t('error404.title')}
      description={t('error404.description')}
    />
  )
}
