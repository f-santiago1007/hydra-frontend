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
  'login.passwordReset': 'Senha redefinida com sucesso! Faça login para continuar.',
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
  'login.mfaHint': 'Insira o código de 6 dígitos do seu aplicativo autenticador.',
  'login.mfaHintSms': 'Insira o código de 6 dígitos enviado por SMS.',
  'login.mfaCode': 'Código de verificação',
  'login.mfaSubmit': 'Verificar',
  'login.mfaSubmitting': 'Verificando...',
  'login.useAnotherAccount': 'Usar outra conta',

  // --- signup ---
  'signup.title': 'Criar conta',
  'signup.name': 'Nome',
  'signup.namePlaceholder': 'Seu nome',
  'signup.passwordPlaceholder': 'Crie uma senha forte',
  'signup.confirmPassword': 'Confirmar senha',
  'signup.submit': 'Criar conta',
  'signup.submitting': 'Criando conta...',
  'signup.hasAccount': 'Já tem uma conta?',
  'signup.signIn': 'Entrar',
  'signup.failed': 'Não foi possível criar a conta',
  'signup.confirmTitle': 'Confirme sua conta',
  'signup.confirmHint': 'Enviamos um código de 6 dígitos para {email}.',
  'signup.confirmCode': 'Código de confirmação',
  'signup.confirmSubmit': 'Confirmar conta',
  'signup.confirmSubmitting': 'Confirmando...',
  'signup.resendCode': 'Reenviar código',
  'signup.codeResent': 'Código reenviado.',

  // --- forgot password ---
  'forgot.title': 'Esqueci minha senha',
  'forgot.intro': 'Informe o e-mail da sua conta e enviaremos um código para redefinir sua senha.',
  'forgot.submit': 'Enviar código de redefinição',
  'forgot.submitting': 'Enviando...',
  'forgot.backToLogin': 'Voltar para o login',
  'forgot.resetTitle': 'Defina uma nova senha',
  'forgot.resetHint': 'Se {email} estiver cadastrado, enviamos um código de 6 dígitos. Insira-o abaixo junto com a nova senha.',
  'forgot.resetCode': 'Código de redefinição',
  'forgot.newPassword': 'Nova senha',
  'forgot.resetSubmit': 'Redefinir senha',
  'forgot.resetSubmitting': 'Redefinindo...',
  'forgot.resetFailed': 'Não foi possível redefinir a senha',

  // --- validation ---
  'validation.required': 'Obrigatório',
  'validation.invalidEmail': 'E-mail inválido',
  'validation.minPassword': 'Mínimo de 8 caracteres',
  'validation.passwordRequirements': 'A senha não atende a todos os requisitos abaixo',
  'validation.passwordMismatch': 'As senhas não coincidem',

  // --- password requirements checklist ---
  'passwordRequirements.title': 'Requisitos da senha',
  'passwordRequirements.minLength': 'Mínimo de 8 caracteres',
  'passwordRequirements.lowercase': 'Uma letra minúscula',
  'passwordRequirements.uppercase': 'Uma letra maiúscula',
  'passwordRequirements.number': 'Um número',
  'passwordRequirements.specialChar': 'Um caractere especial',

  // --- auth errors ---
  'error.invalidCredentials': 'E-mail ou senha inválidos',
  'error.userNotConfirmed': 'Conta ainda não confirmada. Verifique seu e-mail.',
  'error.invalidCode': 'Código inválido',
  'error.codeExpired': 'Código expirado, solicite um novo',
  'error.tooManyAttempts': 'Muitas tentativas. Aguarde um instante e tente novamente.',
  'error.passwordPolicy': 'A senha não atende aos requisitos mínimos',
  'error.emailTaken': 'Este e-mail já está cadastrado',
  'error.loginFailed': 'Não foi possível entrar',
  'error.mfaFailed': 'Falha na verificação',
  'error.launchFailed': 'Não foi possível iniciar o teste',

  // --- navigation ---
  'nav.home': 'Início',
  'nav.performanceTest': 'Teste de Performance',
  'nav.newTest': 'Novo teste',
  'nav.activeTest': 'Teste ativo',
  'nav.history': 'Histórico',
  'nav.settings': 'Configurações',
  'nav.signOut': 'Sair',
  'nav.myAccount': 'Minha conta',

  // --- home ---
  'home.welcome': 'Bem-vindo,',
  'home.welcomeNoName': 'Bem-vindo',
  'home.explanation':
    'O Hidra é uma plataforma de testes de carga distribuídos: orquestre agentes efêmeros para simular tráfego massivo contra a sua infraestrutura e acompanhe throughput, latência e taxa de erro em tempo real.',
  'home.card.newTest.description':
    'Configure o alvo e o perfil de carga, depois dispare os agentes de estresse.',
  'home.card.newTest.meta': 'Pronto para configurar',
  'home.card.activeTest.description':
    'Telemetria ao vivo: acompanhe a vazão, percentis de latência e a taxa de erros.',
  'home.card.activeTest.meta': 'Nenhum teste ativo',
  'home.card.history.description':
    'Execuções anteriores, throughput de pico e médias de latência.',
  'home.card.history.runs.one': '{count} execução registrada',
  'home.card.history.runs.other': '{count} execuções registradas',
  'home.card.history.loading': 'Carregando…',
  'home.card.settings.description':
    'Dados da conta e status da autenticação em duas etapas.',

  // --- setup ---
  'setup.title': 'Teste de Performance',
  'setup.subtitle': 'Defina o alvo e o perfil de carga.',
  'setup.target.title': 'Configuração do alvo',
  'setup.targetUrl': 'URL do alvo',
  'setup.httpMethod': 'Método HTTP',
  'setup.customHeaders': 'Headers customizados',
  'setup.headerNamePlaceholder': 'Nome-do-header',
  'setup.headerValuePlaceholder': 'valor',
  'setup.removeHeader': 'Remover header',
  'setup.addHeader': 'Adicionar header',
  'setup.enableHeader': 'Ativar/desativar header',
  'setup.deleteAllHeaders': 'Excluir tudo',
  'setup.deleteAllHeadersConfirm': 'Excluir todos os headers?',
  'setup.requestBody': 'Corpo da requisição / Payload',
  'setup.formatJson': 'Formatar JSON',
  'setup.load.title': 'Perfil de carga',
  'setup.presets.title': 'Presets',
  'setup.presets.description': 'Comece por um perfil pronto — os números continuam editáveis abaixo.',
  'setup.preset.ramp': 'Teste de rampa',
  'setup.preset.ramp.description': 'Sobe os usuários aos poucos até o alvo para achar onde o sistema satura.',
  'setup.preset.stress': 'Teste de estresse',
  'setup.preset.stress.description': 'Empurra a carga bem além da capacidade esperada até algo ceder.',
  'setup.preset.spike': 'Teste de pico',
  'setup.preset.spike.description': 'Joga toda a carga de uma vez e observa a recuperação.',
  'setup.preset.soak': 'Teste de resistência',
  'setup.preset.soak.description': 'Carga moderada por um longo período, atrás de vazamentos e degradação.',
  'setup.vus': 'Usuários virtuais (VUs)',
  'setup.vusUnit': 'usuários virtuais',
  'setup.vusSlider': 'Seletor de usuários virtuais',
  'setup.vus.description': 'Quantos usuários simultâneos o teste mantém no pico.',
  'setup.timing.title': 'Janela de tempo',
  'setup.timing.description': 'A rampa faz parte da duração total: o que sobra dela roda no pico.',
  'setup.rampUp': 'Rampa de subida (segundos)',
  'setup.duration': 'Duração total (segundos)',
  'setup.shape.title': 'Forma da carga',
  'setup.shape.ramp': 'Rampa',
  'setup.shape.hold': 'Pico sustentado',
  'setup.shape.summary': '0 → {vus} VUs em {ramp}, sustentando por {hold}.',
  'setup.unit.seconds': '{value} s',
  'setup.unit.minutes': '{value} min',
  'setup.unit.hours': '{value} h',
  'setup.launch': 'Teste',
  'setup.launching': 'Lançando...',
  'setup.fixFields': 'Corrija os campos destacados antes de lançar.',
  'setup.error.urlRequired': 'A URL do alvo é obrigatória',
  'setup.error.urlInvalid': 'Informe uma URL http(s) válida',
  'setup.error.vusMin': 'Mínimo de 1 usuário virtual',
  'setup.error.vusMax': 'Máximo de 10.000 usuários virtuais',
  'setup.error.duration': 'A duração deve ser maior que zero',
  'setup.error.rampUpMin': 'A rampa não pode ser negativa',
  'setup.error.rampUpMax': 'A rampa não pode ser maior que a duração total',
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
  'setup.enableParam': 'Ativar/desativar parâmetro',
  'setup.deleteAllParams': 'Excluir tudo',
  'setup.deleteAllParamsConfirm': 'Excluir todos os parâmetros?',
  'setup.deleteAllYes': 'Sim, excluir',
  'setup.deleteAllCancel': 'Cancelar',
  'setup.searchParams': 'Buscar parâmetros...',
  'setup.searchHeaders': 'Buscar headers...',
  'setup.noResults': 'Nenhum resultado encontrado',
  'setup.noItems': 'Nenhum item adicionado',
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
    'Provisionando a frota de agentes nas regiões... a telemetria aparecerá em instantes.',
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

  // --- error pages ---
  'error404.title': 'Alvo não encontrado',
  'error404.description':
    'Essa rota saiu do ar — não existe no mapa de ataque do Hidra. Confira o endereço ou volte para o início.',
  'error403.title': 'Acesso negado',
  'error403.description':
    'Essa área está fora do seu clearance. Se acha que isso é um engano, fale com quem administra sua conta.',
  'error.requestedPath': 'Caminho solicitado',
  'error.backHome': 'Voltar para o início',
} as const

export type TranslationKey = keyof typeof ptBR

const en: Record<TranslationKey, string> = {
  'auth.tagline': 'distributed load testing platform',

  'login.title': 'Sign in',
  'login.mfaTitle': 'Verify your identity',
  'login.registered': 'Account created successfully! Sign in to continue.',
  'login.passwordReset': 'Password reset successfully! Sign in to continue.',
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
  'login.mfaHint': 'Enter the 6-digit code from your authenticator app.',
  'login.mfaHintSms': 'Enter the 6-digit code sent by SMS.',
  'login.mfaCode': 'Verification code',
  'login.mfaSubmit': 'Verify',
  'login.mfaSubmitting': 'Verifying...',
  'login.useAnotherAccount': 'Use another account',

  'signup.title': 'Create account',
  'signup.name': 'Name',
  'signup.namePlaceholder': 'Your name',
  'signup.passwordPlaceholder': 'Create a strong password',
  'signup.confirmPassword': 'Confirm password',
  'signup.submit': 'Create account',
  'signup.submitting': 'Creating account...',
  'signup.hasAccount': 'Already have an account?',
  'signup.signIn': 'Sign in',
  'signup.failed': 'Could not create the account',
  'signup.confirmTitle': 'Confirm your account',
  'signup.confirmHint': 'We sent a 6-digit code to {email}.',
  'signup.confirmCode': 'Confirmation code',
  'signup.confirmSubmit': 'Confirm account',
  'signup.confirmSubmitting': 'Confirming...',
  'signup.resendCode': 'Resend code',
  'signup.codeResent': 'Code resent.',

  'forgot.title': 'Forgot my password',
  'forgot.intro': "Enter your account email and we'll send a code to reset your password.",
  'forgot.submit': 'Send reset code',
  'forgot.submitting': 'Sending...',
  'forgot.backToLogin': 'Back to sign in',
  'forgot.resetTitle': 'Set a new password',
  'forgot.resetHint': "If {email} is registered, we sent a 6-digit code. Enter it below along with your new password.",
  'forgot.resetCode': 'Reset code',
  'forgot.newPassword': 'New password',
  'forgot.resetSubmit': 'Reset password',
  'forgot.resetSubmitting': 'Resetting...',
  'forgot.resetFailed': 'Could not reset the password',

  'validation.required': 'Required',
  'validation.invalidEmail': 'Invalid email',
  'validation.minPassword': 'At least 8 characters',
  'validation.passwordRequirements': "Password doesn't meet all the requirements below",
  'validation.passwordMismatch': 'Passwords do not match',

  'passwordRequirements.title': 'Password requirements',
  'passwordRequirements.minLength': 'At least 8 characters',
  'passwordRequirements.lowercase': 'One lowercase letter',
  'passwordRequirements.uppercase': 'One uppercase letter',
  'passwordRequirements.number': 'One number',
  'passwordRequirements.specialChar': 'One special character',

  'error.invalidCredentials': 'Invalid email or password',
  'error.userNotConfirmed': 'Account not confirmed yet. Check your email.',
  'error.invalidCode': 'Invalid code',
  'error.codeExpired': 'Code expired, request a new one',
  'error.tooManyAttempts': 'Too many attempts. Please wait a moment and try again.',
  'error.passwordPolicy': "Password doesn't meet the minimum requirements",
  'error.emailTaken': 'This email is already registered',
  'error.loginFailed': 'Could not sign in',
  'error.mfaFailed': 'Verification failed',
  'error.launchFailed': 'Failed to launch test',

  'nav.home': 'Home',
  'nav.performanceTest': 'Performance Test',
  'nav.newTest': 'New Test',
  'nav.activeTest': 'Active Test',
  'nav.history': 'History',
  'nav.settings': 'Settings',
  'nav.signOut': 'Sign out',
  'nav.myAccount': 'My account',

  'home.welcome': 'Welcome,',
  'home.welcomeNoName': 'Welcome',
  'home.explanation':
    'Hidra is a distributed load-testing platform: orchestrate ephemeral agents to simulate massive traffic against your infrastructure and track throughput, latency and error rate in real time.',
  'home.card.newTest.description':
    'Configure the target and load profile, then unleash the stress agents.',
  'home.card.newTest.meta': 'Ready to configure',
  'home.card.activeTest.description':
    'Live telemetry: track throughput, latency percentiles and error rate.',
  'home.card.activeTest.meta': 'No active test',
  'home.card.history.description': 'Past runs, peak throughput and average latency.',
  'home.card.history.runs.one': '{count} run recorded',
  'home.card.history.runs.other': '{count} runs recorded',
  'home.card.history.loading': 'Loading…',
  'home.card.settings.description': 'Account details and two-factor authentication status.',

  'setup.title': 'Performance Test',
  'setup.subtitle': 'Define the target and load profile.',
  'setup.target.title': 'Target Configuration',
  'setup.targetUrl': 'Target URL',
  'setup.httpMethod': 'HTTP Method',
  'setup.customHeaders': 'Custom Headers',
  'setup.headerNamePlaceholder': 'Header-Name',
  'setup.headerValuePlaceholder': 'value',
  'setup.removeHeader': 'Remove header',
  'setup.addHeader': 'Add header',
  'setup.enableHeader': 'Enable/disable header',
  'setup.deleteAllHeaders': 'Delete all',
  'setup.deleteAllHeadersConfirm': 'Delete all headers?',
  'setup.requestBody': 'Request Body / Payload',
  'setup.formatJson': 'Format JSON',
  'setup.load.title': 'Load Profile',
  'setup.presets.title': 'Presets',
  'setup.presets.description': 'Start from a ready-made profile — every number stays editable below.',
  'setup.preset.ramp': 'Ramp test',
  'setup.preset.ramp.description': 'Adds users gradually up to the target to find where the system saturates.',
  'setup.preset.stress': 'Stress test',
  'setup.preset.stress.description': 'Pushes load well past the expected capacity until something gives.',
  'setup.preset.spike': 'Spike test',
  'setup.preset.spike.description': 'Throws the whole load in at once and watches the recovery.',
  'setup.preset.soak': 'Soak test',
  'setup.preset.soak.description': 'Moderate load over a long window, hunting leaks and slow degradation.',
  'setup.vus': 'Virtual Users (VUs)',
  'setup.vusUnit': 'virtual users',
  'setup.vusSlider': 'Virtual users slider',
  'setup.vus.description': 'How many concurrent users the test holds at peak.',
  'setup.timing.title': 'Timing',
  'setup.timing.description': 'The ramp is part of the total duration — whatever is left runs at peak.',
  'setup.rampUp': 'Ramp-up (seconds)',
  'setup.duration': 'Total duration (seconds)',
  'setup.shape.title': 'Load shape',
  'setup.shape.ramp': 'Ramp',
  'setup.shape.hold': 'Sustained peak',
  'setup.shape.summary': '0 → {vus} VUs over {ramp}, then held for {hold}.',
  'setup.unit.seconds': '{value}s',
  'setup.unit.minutes': '{value}min',
  'setup.unit.hours': '{value}h',
  'setup.launch': 'Test',
  'setup.launching': 'Launching...',
  'setup.fixFields': 'Fix the highlighted fields before launching.',
  'setup.error.urlRequired': 'Target URL is required',
  'setup.error.urlInvalid': 'Enter a valid http(s) URL',
  'setup.error.vusMin': 'Must be at least 1 virtual user',
  'setup.error.vusMax': 'Max 10,000 virtual users',
  'setup.error.duration': 'Duration must be greater than 0',
  'setup.error.rampUpMin': 'Ramp-up cannot be negative',
  'setup.error.rampUpMax': 'Ramp-up cannot exceed the total duration',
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
  'setup.enableParam': 'Enable/disable parameter',
  'setup.deleteAllParams': 'Delete all',
  'setup.deleteAllParamsConfirm': 'Delete all parameters?',
  'setup.deleteAllYes': 'Yes, delete',
  'setup.deleteAllCancel': 'Cancel',
  'setup.searchParams': 'Search parameters...',
  'setup.searchHeaders': 'Search headers...',
  'setup.noResults': 'No results found',
  'setup.noItems': 'No items added',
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
    'Provisioning agent fleet across regions... telemetry will appear shortly.',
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

  'error404.title': 'Target not found',
  'error404.description':
    "This route went dark — it's not on Hidra's attack map. Check the address or head back home.",
  'error403.title': 'Access denied',
  'error403.description':
    "This area is outside your clearance. If you think that's a mistake, contact your account admin.",
  'error.requestedPath': 'Requested path',
  'error.backHome': 'Back to home',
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
