/**
 * Minimal i18n: the locale is resolved once from the browser at startup and
 * never changes at runtime, so no context or re-render plumbing is needed —
 * `t()` is a plain function. pt-BR is the source of truth and the fallback;
 * every other catalogue is typed against it, so a missing or stale key is a
 * compile error rather than a blank string in the UI.
 *
 * Deliberately untranslated: test status names (PENDING/RUNNING/COMPLETED/
 * ABORTED), HTTP methods, status-code buckets and the simulated log stream —
 * those are machine output, and the log lines will come from the backend once
 * it replaces the mock.
 */

const SUPPORTED = ['pt-BR', 'en'] as const
export type Locale = (typeof SUPPORTED)[number]

export const DEFAULT_LOCALE: Locale = 'pt-BR'

const ptBR = {
  // --- auth shell ---
  'auth.tagline': 'plataforma de testes de carga distribuídos',

  // --- login ---
  'login.title': 'Entrar',
  'login.mfaTitle': 'Verifique sua identidade',
  'login.registered': 'Conta criada com sucesso! Faça login para continuar.',
  'login.email': 'E-mail',
  'login.emailPlaceholder': 'voce@empresa.com',
  'login.password': 'Senha',
  'login.forgot': 'Esqueci minha senha',
  'login.showPassword': 'Mostrar senha',
  'login.hidePassword': 'Ocultar senha',
  'login.rememberMe': 'Manter conectado',
  'login.submit': 'Entrar',
  'login.submitting': 'Entrando...',
  'login.noAccount': 'Não tem uma conta?',
  'login.createAccount': 'Criar conta',
  'login.demoCredentials': 'Credenciais de demonstração:',
  'login.mfaHint': 'Insira o código de 6 dígitos do seu aplicativo autenticador.',
  'login.mfaCode': 'Código de verificação',
  'login.mfaSubmit': 'Verificar',
  'login.mfaSubmitting': 'Verificando...',
  'login.useAnotherAccount': 'Usar outra conta',

  // --- signup ---
  'signup.title': 'Criar conta',
  'signup.name': 'Nome',
  'signup.namePlaceholder': 'Seu nome',
  'signup.passwordPlaceholder': 'Mínimo de 8 caracteres',
  'signup.confirmPassword': 'Confirmar senha',
  'signup.submit': 'Criar conta',
  'signup.submitting': 'Criando conta...',
  'signup.hasAccount': 'Já tem uma conta?',
  'signup.signIn': 'Entrar',
  'signup.failed': 'Não foi possível criar a conta',

  // --- forgot password ---
  'forgot.title': 'Esqueci minha senha',
  'forgot.sentTitle': 'Verifique seu e-mail',
  'forgot.intro': 'Informe o e-mail da sua conta e enviaremos um link para redefinir sua senha.',
  'forgot.sent':
    'Se {email} estiver cadastrado, você receberá um link para redefinir sua senha em instantes.',
  'forgot.submit': 'Enviar link de redefinição',
  'forgot.submitting': 'Enviando...',
  'forgot.backToLogin': 'Voltar para o login',

  // --- validation ---
  'validation.required': 'Obrigatório',
  'validation.invalidEmail': 'E-mail inválido',
  'validation.minPassword': 'Mínimo de 8 caracteres',
  'validation.passwordMismatch': 'As senhas não coincidem',

  // --- auth errors ---
  'error.invalidCredentials': 'E-mail ou senha inválidos',
  'error.mfaExpired': 'Sessão de verificação expirada, faça login novamente',
  'error.mfaInvalid': 'Código de verificação inválido',
  'error.emailTaken': 'Este e-mail já está cadastrado',
  'error.loginFailed': 'Não foi possível entrar',
  'error.mfaFailed': 'Falha na verificação',
  'error.launchFailed': 'Não foi possível iniciar o teste',

  // --- navigation ---
  'nav.home': 'Início',
  'nav.newTest': 'Novo teste',
  'nav.activeTest': 'Teste ativo',
  'nav.history': 'Histórico',
  'nav.collapse': 'Recolher',
  'nav.settings': 'Configurações',
  'nav.signOut': 'Sair',
  'nav.openUserMenu': 'Abrir menu do usuário',
  'nav.myAccount': 'Minha conta',

  // --- home ---
  'home.welcome': 'Bem-vindo, {name}',
  'home.welcomeNoName': 'Bem-vindo',
  'home.subtitle': 'Escolha uma operação para começar.',
  'home.card.newTest.description':
    'Configure o alvo e o perfil de carga, depois dispare o enxame de Lambdas.',
  'home.card.newTest.meta': 'Pronto para configurar',
  'home.card.activeTest.description':
    'Telemetria ao vivo: throughput, percentis de latência e taxa de erro.',
  'home.card.activeTest.meta': 'Nenhum teste ativo',
  'home.card.history.description':
    'Execuções anteriores, throughput de pico e latência média.',
  'home.card.history.runs.one': '{count} execução registrada',
  'home.card.history.runs.other': '{count} execuções registradas',
  'home.card.history.loading': 'Carregando…',
  'home.card.settings.description':
    'Dados da conta e status da autenticação em duas etapas.',

  // --- setup ---
  'setup.title': 'Configurador de ataque',
  'setup.subtitle': 'Defina o alvo e o perfil de carga, depois dispare o enxame de Lambdas.',
  'setup.target.title': 'Configuração do alvo',
  'setup.targetUrl': 'URL do alvo',
  'setup.httpMethod': 'Método HTTP',
  'setup.customHeaders': 'Headers customizados',
  'setup.headerNamePlaceholder': 'Nome-do-header',
  'setup.headerValuePlaceholder': 'valor',
  'setup.removeHeader': 'Remover header',
  'setup.addHeader': 'Adicionar header',
  'setup.requestBody': 'Corpo da requisição / Payload',
  'setup.formatJson': 'Formatar JSON',
  'setup.load.title': 'Perfil de carga',
  'setup.loadType': 'Tipo de carga',
  'setup.loadType.api': 'Carga de API (k6)',
  'setup.loadType.apiDescription': 'Throughput HTTP puro',
  'setup.loadType.browser': 'Simulação de navegador',
  'setup.loadType.browserDescription': 'Puppeteer / Playwright',
  'setup.vus': 'Usuários virtuais (VUs)',
  'setup.vusUnit': 'usuários virtuais',
  'setup.vusSlider': 'Seletor de usuários virtuais',
  'setup.duration': 'Duração (segundos)',
  'setup.launch': 'Lançar Hidra',
  'setup.launching': 'Lançando...',
  'setup.fixFields': 'Corrija os campos destacados antes de lançar.',
  'setup.error.urlRequired': 'A URL do alvo é obrigatória',
  'setup.error.urlInvalid': 'Informe uma URL http(s) válida',
  'setup.error.vusMin': 'Mínimo de 1 usuário virtual',
  'setup.error.vusMax': 'Máximo de 10.000 usuários virtuais',
  'setup.error.duration': 'A duração deve ser maior que zero',
  'setup.error.invalidJson': 'JSON inválido',
  'setup.error.headerName': 'Nome de header inválido: use apenas letras, números e - _ .',
  'setup.error.headerValue': 'O valor do header não pode conter quebras de linha',
  'setup.urlPreview': 'Preview da URL final',
  'setup.urlPreviewEmpty': 'A URL final aparecerá aqui conforme você preenche os campos acima',
  'setup.tabs.params': 'Params',
  'setup.tabs.auth': 'Auth',
  'setup.tabs.headers': 'Headers',
  'setup.tabs.body': 'Body',
  'setup.queryParams': 'Query parameters',
  'setup.paramNamePlaceholder': 'nome-do-parâmetro',
  'setup.paramValuePlaceholder': 'valor',
  'setup.removeParam': 'Remover parâmetro',
  'setup.addParam': 'Adicionar parâmetro',
  'setup.searchParams': 'Buscar parâmetros...',
  'setup.searchHeaders': 'Buscar headers...',
  'setup.noResults': 'Nenhum resultado encontrado',
  'setup.copyUrl': 'Copiar URL',
  'setup.copied': 'Copiado!',
  'setup.bulkEdit': 'Edição em massa',
  'setup.formEdit': 'Editar campos',
  'setup.bulkPlaceholderHeaders': 'Content-Type: application/json\nAuthorization: Bearer token',
  'setup.bulkPlaceholderParams': 'user_id: 42\nsort: desc',
  'setup.auth.type': 'Tipo de autenticação',
  'setup.auth.type.none': 'Nenhuma',
  'setup.auth.type.bearer': 'Bearer Token',
  'setup.auth.type.basic': 'Basic Auth',
  'setup.auth.type.apiKey': 'API Key',
  'setup.auth.type.awsIam': 'AWS IAM (SigV4)',
  'setup.auth.noneDescription': 'Nenhuma autenticação será enviada com as requisições.',
  'setup.auth.username': 'Usuário',
  'setup.auth.password': 'Senha',
  'setup.auth.token': 'Token',
  'setup.auth.keyName': 'Nome da chave',
  'setup.auth.keyValue': 'Valor da chave',
  'setup.auth.addTo': 'Adicionar em',
  'setup.auth.addTo.header': 'Header',
  'setup.auth.addTo.query': 'Query param',
  'setup.auth.accessKeyId': 'Access Key ID',
  'setup.auth.secretAccessKey': 'Secret Access Key',
  'setup.auth.region': 'Região',
  'setup.auth.service': 'Serviço',
  'setup.auth.sessionToken': 'Session Token',
  'setup.auth.optional': 'opcional',

  // --- dashboard ---
  'dashboard.empty.title': 'Nenhum teste ativo',
  'dashboard.empty.description':
    'Configure um ataque na página de setup para ver a telemetria ao vivo aqui.',
  'dashboard.empty.cta': 'Novo teste',
  'dashboard.title': 'Ataque ativo',
  'dashboard.provisioning':
    'Provisionando a frota de Lambdas nas regiões... a telemetria aparecerá em instantes.',
  'dashboard.metric.tps': 'TPS atual',
  'dashboard.metric.p90': 'Latência P90',
  'dashboard.metric.p99': 'Latência P99',
  'dashboard.metric.errorRate': 'Taxa de erro',
  'dashboard.chart.throughput': 'Throughput',
  'dashboard.chart.throughputSubtitle': 'TPS ao longo do tempo',
  'dashboard.chart.latency': 'Latência',
  'dashboard.chart.latencySubtitle': 'P90 / P99 ao longo do tempo',
  'dashboard.chart.statusCodes': 'Códigos de status',
  'dashboard.chart.statusCodesSubtitle': 'Distribuição das respostas',
  'dashboard.awaitingResponses': 'Aguardando as primeiras respostas...',
  'dashboard.requests': 'requisições',
  'dashboard.waitingOutput': 'Aguardando saída...',

  // --- kill switch ---
  'kill.abort': 'ABORTAR TESTE',
  'kill.aborting': 'Abortando...',
  'kill.confirm': 'Confirmar aborto?',
  'kill.yes': 'Sim, abortar',
  'kill.cancel': 'Cancelar',

  // --- history ---
  'history.title': 'Histórico de testes',
  'history.subtitle': 'Ataques anteriores e seus resultados.',
  'history.column.date': 'Data / Hora',
  'history.column.targetUrl': 'URL do alvo',
  'history.column.vus': 'VUs',
  'history.column.maxTps': 'TPS máx.',
  'history.column.avgP90': 'P90 médio',
  'history.column.status': 'Status',
  'history.column.actions': 'Ações',
  'history.viewDetails': 'Ver detalhes',
  'history.detail.testId': 'ID do teste',
  'history.detail.target': 'Alvo',
  'history.detail.peakThroughput': 'Throughput de pico',
  'history.detail.avgP90': 'Latência P90 média',
  'history.empty': 'Nenhum teste foi executado ainda.',
  'history.loading': 'Carregando histórico...',

  // --- settings ---
  'settings.title': 'Configurações',
  'settings.subtitle': 'Informações da sua conta.',
  'settings.profile.title': 'Perfil',
  'settings.profile.subtitle': 'Dados da sua conta',
  'settings.security.title': 'Segurança',
  'settings.security.subtitle': 'Autenticação em duas etapas',
  'settings.mfa.label': 'Autenticação multifator (MFA)',
  'settings.mfa.enabled': 'Habilitada para esta instância.',
  'settings.mfa.disabled': 'Ainda não habilitada nesta instância.',
  'settings.mfa.active': 'Ativo',
  'settings.mfa.inactive': 'Inativo',
} as const

export type TranslationKey = keyof typeof ptBR

const en: Record<TranslationKey, string> = {
  'auth.tagline': 'distributed load testing platform',

  'login.title': 'Sign in',
  'login.mfaTitle': 'Verify your identity',
  'login.registered': 'Account created successfully! Sign in to continue.',
  'login.email': 'Email',
  'login.emailPlaceholder': 'you@company.com',
  'login.password': 'Password',
  'login.forgot': 'Forgot my password',
  'login.showPassword': 'Show password',
  'login.hidePassword': 'Hide password',
  'login.rememberMe': 'Keep me signed in',
  'login.submit': 'Sign in',
  'login.submitting': 'Signing in...',
  'login.noAccount': "Don't have an account?",
  'login.createAccount': 'Create account',
  'login.demoCredentials': 'Demo credentials:',
  'login.mfaHint': 'Enter the 6-digit code from your authenticator app.',
  'login.mfaCode': 'Verification code',
  'login.mfaSubmit': 'Verify',
  'login.mfaSubmitting': 'Verifying...',
  'login.useAnotherAccount': 'Use another account',

  'signup.title': 'Create account',
  'signup.name': 'Name',
  'signup.namePlaceholder': 'Your name',
  'signup.passwordPlaceholder': 'At least 8 characters',
  'signup.confirmPassword': 'Confirm password',
  'signup.submit': 'Create account',
  'signup.submitting': 'Creating account...',
  'signup.hasAccount': 'Already have an account?',
  'signup.signIn': 'Sign in',
  'signup.failed': 'Could not create the account',

  'forgot.title': 'Forgot my password',
  'forgot.sentTitle': 'Check your email',
  'forgot.intro': "Enter your account email and we'll send a link to reset your password.",
  'forgot.sent':
    'If {email} is registered, you will receive a link to reset your password shortly.',
  'forgot.submit': 'Send reset link',
  'forgot.submitting': 'Sending...',
  'forgot.backToLogin': 'Back to sign in',

  'validation.required': 'Required',
  'validation.invalidEmail': 'Invalid email',
  'validation.minPassword': 'At least 8 characters',
  'validation.passwordMismatch': 'Passwords do not match',

  'error.invalidCredentials': 'Invalid email or password',
  'error.mfaExpired': 'Verification session expired, please sign in again',
  'error.mfaInvalid': 'Invalid verification code',
  'error.emailTaken': 'This email is already registered',
  'error.loginFailed': 'Could not sign in',
  'error.mfaFailed': 'Verification failed',
  'error.launchFailed': 'Failed to launch test',

  'nav.home': 'Home',
  'nav.newTest': 'New Test',
  'nav.activeTest': 'Active Test',
  'nav.history': 'History',
  'nav.collapse': 'Collapse',
  'nav.settings': 'Settings',
  'nav.signOut': 'Sign out',
  'nav.openUserMenu': 'Open user menu',
  'nav.myAccount': 'My account',

  'home.welcome': 'Welcome, {name}',
  'home.welcomeNoName': 'Welcome',
  'home.subtitle': 'Pick an operation to get started.',
  'home.card.newTest.description':
    'Configure a target and load profile, then unleash the Lambda swarm.',
  'home.card.newTest.meta': 'Ready to configure',
  'home.card.activeTest.description':
    'Live telemetry: throughput, latency percentiles and error rate.',
  'home.card.activeTest.meta': 'No active test',
  'home.card.history.description': 'Past strikes, their peak throughput and average latency.',
  'home.card.history.runs.one': '{count} run recorded',
  'home.card.history.runs.other': '{count} runs recorded',
  'home.card.history.loading': 'Loading…',
  'home.card.settings.description': 'Account details and two-factor authentication status.',

  'setup.title': 'Strike Configurator',
  'setup.subtitle': 'Define the target and load profile, then unleash the Lambda swarm.',
  'setup.target.title': 'Target Configuration',
  'setup.targetUrl': 'Target URL',
  'setup.httpMethod': 'HTTP Method',
  'setup.customHeaders': 'Custom Headers',
  'setup.headerNamePlaceholder': 'Header-Name',
  'setup.headerValuePlaceholder': 'value',
  'setup.removeHeader': 'Remove header',
  'setup.addHeader': 'Add header',
  'setup.requestBody': 'Request Body / Payload',
  'setup.formatJson': 'Format JSON',
  'setup.load.title': 'Load Profile',
  'setup.loadType': 'Load Type',
  'setup.loadType.api': 'API Load (k6)',
  'setup.loadType.apiDescription': 'Raw HTTP throughput',
  'setup.loadType.browser': 'Browser Simulation',
  'setup.loadType.browserDescription': 'Puppeteer / Playwright',
  'setup.vus': 'Virtual Users (VUs)',
  'setup.vusUnit': 'virtual users',
  'setup.vusSlider': 'Virtual users slider',
  'setup.duration': 'Duration (seconds)',
  'setup.launch': 'Launch Hidra',
  'setup.launching': 'Launching...',
  'setup.fixFields': 'Fix the highlighted fields before launching.',
  'setup.error.urlRequired': 'Target URL is required',
  'setup.error.urlInvalid': 'Enter a valid http(s) URL',
  'setup.error.vusMin': 'Must be at least 1 virtual user',
  'setup.error.vusMax': 'Max 10,000 virtual users',
  'setup.error.duration': 'Duration must be greater than 0',
  'setup.error.invalidJson': 'Invalid JSON',
  'setup.error.headerName': 'Invalid header name: use only letters, digits and - _ .',
  'setup.error.headerValue': 'Header values cannot contain line breaks',
  'setup.urlPreview': 'Final URL preview',
  'setup.urlPreviewEmpty': 'The final URL will appear here as you fill in the fields above',
  'setup.tabs.params': 'Params',
  'setup.tabs.auth': 'Auth',
  'setup.tabs.headers': 'Headers',
  'setup.tabs.body': 'Body',
  'setup.queryParams': 'Query parameters',
  'setup.paramNamePlaceholder': 'param-name',
  'setup.paramValuePlaceholder': 'value',
  'setup.removeParam': 'Remove parameter',
  'setup.addParam': 'Add parameter',
  'setup.searchParams': 'Search parameters...',
  'setup.searchHeaders': 'Search headers...',
  'setup.noResults': 'No results found',
  'setup.copyUrl': 'Copy URL',
  'setup.copied': 'Copied!',
  'setup.bulkEdit': 'Bulk Edit',
  'setup.formEdit': 'Form Edit',
  'setup.bulkPlaceholderHeaders': 'Content-Type: application/json\nAuthorization: Bearer token',
  'setup.bulkPlaceholderParams': 'user_id: 42\nsort: desc',
  'setup.auth.type': 'Auth type',
  'setup.auth.type.none': 'None',
  'setup.auth.type.bearer': 'Bearer Token',
  'setup.auth.type.basic': 'Basic Auth',
  'setup.auth.type.apiKey': 'API Key',
  'setup.auth.type.awsIam': 'AWS IAM (SigV4)',
  'setup.auth.noneDescription': 'No authentication will be sent with the requests.',
  'setup.auth.username': 'Username',
  'setup.auth.password': 'Password',
  'setup.auth.token': 'Token',
  'setup.auth.keyName': 'Key name',
  'setup.auth.keyValue': 'Key value',
  'setup.auth.addTo': 'Add to',
  'setup.auth.addTo.header': 'Header',
  'setup.auth.addTo.query': 'Query param',
  'setup.auth.accessKeyId': 'Access Key ID',
  'setup.auth.secretAccessKey': 'Secret Access Key',
  'setup.auth.region': 'Region',
  'setup.auth.service': 'Service',
  'setup.auth.sessionToken': 'Session Token',
  'setup.auth.optional': 'optional',

  'dashboard.empty.title': 'No active test',
  'dashboard.empty.description':
    'Configure a strike from the setup page to see live telemetry here.',
  'dashboard.empty.cta': 'New Test',
  'dashboard.title': 'Active Strike',
  'dashboard.provisioning':
    'Provisioning Lambda fleet across regions... telemetry will appear shortly.',
  'dashboard.metric.tps': 'Current TPS',
  'dashboard.metric.p90': 'P90 Latency',
  'dashboard.metric.p99': 'P99 Latency',
  'dashboard.metric.errorRate': 'Error Rate',
  'dashboard.chart.throughput': 'Throughput',
  'dashboard.chart.throughputSubtitle': 'TPS over time',
  'dashboard.chart.latency': 'Latency',
  'dashboard.chart.latencySubtitle': 'P90 / P99 over time',
  'dashboard.chart.statusCodes': 'Status Codes',
  'dashboard.chart.statusCodesSubtitle': 'Response breakdown',
  'dashboard.awaitingResponses': 'Awaiting first responses...',
  'dashboard.requests': 'requests',
  'dashboard.waitingOutput': 'Waiting for output...',

  'kill.abort': 'ABORT TEST',
  'kill.aborting': 'Aborting...',
  'kill.confirm': 'Confirm abort?',
  'kill.yes': 'Yes, kill it',
  'kill.cancel': 'Cancel',

  'history.title': 'Test History',
  'history.subtitle': 'Past strikes and their results.',
  'history.column.date': 'Date / Time',
  'history.column.targetUrl': 'Target URL',
  'history.column.vus': 'VUs',
  'history.column.maxTps': 'Max TPS',
  'history.column.avgP90': 'Avg P90',
  'history.column.status': 'Status',
  'history.column.actions': 'Actions',
  'history.viewDetails': 'View Details',
  'history.detail.testId': 'Test ID',
  'history.detail.target': 'Target',
  'history.detail.peakThroughput': 'Peak Throughput',
  'history.detail.avgP90': 'Avg P90 Latency',
  'history.empty': 'No tests have been run yet.',
  'history.loading': 'Loading history...',

  'settings.title': 'Settings',
  'settings.subtitle': 'Your account information.',
  'settings.profile.title': 'Profile',
  'settings.profile.subtitle': 'Your account details',
  'settings.security.title': 'Security',
  'settings.security.subtitle': 'Two-factor authentication',
  'settings.mfa.label': 'Multi-factor authentication (MFA)',
  'settings.mfa.enabled': 'Enabled for this instance.',
  'settings.mfa.disabled': 'Not yet enabled for this instance.',
  'settings.mfa.active': 'Active',
  'settings.mfa.inactive': 'Inactive',
}

const CATALOGUES: Record<Locale, Record<TranslationKey, string>> = {
  'pt-BR': ptBR,
  en,
}

/**
 * Picks the first browser-preferred language we actually ship, matching on the
 * primary subtag so `pt-PT` and `en-GB` resolve too. Falls back to pt-BR.
 */
function detectLocale(): Locale {
  const preferred =
    typeof navigator === 'undefined'
      ? []
      : navigator.languages?.length
        ? navigator.languages
        : [navigator.language]

  for (const tag of preferred) {
    const primary = tag?.toLowerCase().split('-')[0]
    if (primary === 'pt') return 'pt-BR'
    if (primary === 'en') return 'en'
  }
  return DEFAULT_LOCALE
}

export const locale = detectLocale()

const dictionary = CATALOGUES[locale]

/** Interpolates `{name}` placeholders; unknown placeholders are left intact. */
export function t(key: TranslationKey, vars?: Record<string, string | number>): string {
  const template = dictionary[key]
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  )
}

type PluralBase = 'home.card.history.runs'

/** Chooses the `.one` / `.other` variant of `base` using the locale's rules. */
export function tPlural(base: PluralBase, count: number): string {
  const category = new Intl.PluralRules(locale).select(count)
  const key = `${base}.${category === 'one' ? 'one' : 'other'}` as TranslationKey
  return t(key, { count: count.toLocaleString(locale) })
}

/** Keeps `<html lang>` in sync with the resolved locale. */
export function applyDocumentLang(): void {
  document.documentElement.lang = locale
}
