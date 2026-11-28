/*
  Todo el contenido editable de la web vive aquí.
  Reglas de honestidad (PRODUCT.md de TaQ): nada de testimonios, logos de clientes,
  métricas ni años de experiencia inventados. TaQ está en desarrollo.
  Los precios los fija AXM: se editan aquí (SERVICES, MONTHLY) y se reflejan en la
  web, en el HTML estático para buscadores, en llms.txt y en el JSON-LD.
*/

export const CONTACT_EMAIL = 'axm.central@outlook.com'

export const SITE_URL = 'https://axm.qd.je/'

/* La misma etiqueta en la barra, el hero y la barra móvil: una acción, un nombre. */
export const CTA_LABEL = 'Pide un piloto gratis'

/* Llamada inicial sin costo. Se agenda por email. */
export const FREE_CALL = { minutes: 30, label: 'Primera llamada de 30 minutos sin costo' }

export const LINKS = {
  githubDevs: 'https://github.com/AXM-DEVs',
  githubD: 'https://github.com/AXM-D',
  taq: 'https://github.com/AXM-DEVs/TaQ',
}

export const NAV = [
  { label: 'Radar', href: '#radar' },
  { label: 'Gratis', href: `${SITE_URL}herramientas/` },
  { label: 'Servicios', href: '#servicios' },
  { label: 'TaQ', href: '#taq' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Preguntas', href: '#preguntas' },
]

/* ---------- AXM Radar: el producto ----------
   Solo lo que el código hace hoy (TaQ, rama axm-radar, crates/radar). Lo que falta va en `next`.
   La demostración usa proveedores ficticios y lo dice. */
export const RADAR = {
  name: 'AXM Radar',
  badge: 'Piloto gratis abierto para empresas de Nuevo León',
  title: '¿Alguno de tus proveedores ya está en una lista negra?',
  lead: 'AXM Radar cruza tu lista de proveedores contra la 69-B del SAT y la lista de sanciones y restricciones de EE. UU., revisa qué tan fácil es suplantar su correo y te dice qué revisar, con la fuente de cada alerta.',
  problem: {
    title: 'Las listas cambian sin avisarte',
    lead: 'Lo común es revisar al proveedor una vez, al darlo de alta. Las listas siguen cambiando después.',
    items: [
      {
        t: 'Lista 69-B del SAT',
        d: 'El SAT publica en el DOF a los contribuyentes que facturan operaciones simuladas. Si un proveedor queda como definitivo, sus facturas te pueden dejar de servir para deducir.',
        href: 'https://www.gob.mx/sat/acciones-y-programas/notificacion-a-contribuyentes-con-operaciones-presuntamente-inexistentes-y-listados-definitivos-333336',
      },
      {
        t: 'Consolidated Screening List de EE. UU.',
        d: 'Reúne listas de restricciones del gobierno de EE. UU., entre ellas la SDN de OFAC y la Entity List. Si exportas, tu cliente espera que tus proveedores no estén ahí.',
        href: 'https://www.trade.gov/consolidated-screening-list',
      },
      {
        t: 'El correo del proveedor',
        d: 'Si su dominio no tiene SPF ni DMARC, es más fácil mandarte una factura o un cambio de cuenta bancaria falsos a su nombre.',
      },
    ],
  },
  steps: [
    { t: 'Mandas tu lista', d: 'Un CSV o Excel con razón social y, si los tienes, RFC, país y sitio web. Acepta encabezados en español.' },
    { t: 'Se cruza', d: 'Por RFC, por nombre exacto y por nombre parecido, sin confundir «S.A. de C.V.» con parte del nombre. Cada coincidencia dice por qué salió.' },
    { t: 'Una persona decide', d: 'Una coincidencia es una alerta para revisar, no una acusación. La marcas como revisada o descartada.' },
    { t: 'Se vuelve a cruzar', d: 'Cuando las listas cambian, se cruza otra vez y solo te avisa de lo nuevo.' },
  ],
  today: [
    'Cruce contra la 69-B del SAT y la Consolidated Screening List',
    'Coincidencia por RFC, nombre exacto y nombre parecido, con el motivo',
    'Ciberseguridad pública del dominio de cada proveedor, de la A a la F',
    'Tablero con semáforo, reporte imprimible por proveedor y alertas',
  ],
  next: [
    'Noticias adversas por proveedor (en prueba)',
    'Entity List de la UFLPA (trabajo forzoso)',
    'Alertas por correo',
    'Versión en la nube con acceso para tu equipo',
  ],
  pilot: {
    title: 'Piloto gratis de 30 días',
    points: [
      'Hasta 50 proveedores de tu catálogo',
      'Resultado con semáforo y reporte por proveedor',
      'Una llamada para revisarlo juntos',
      'Sin contrato ni tarjeta',
    ],
    after: 'Después del piloto, si te sirve, hay un plan mensual según cuántos proveedores vigilas. El precio se acuerda por escrito antes de cobrar nada.',
  },
  privacy: 'Tu lista se usa solo para tu piloto, no se comparte y se borra cuando lo pidas.',
  disclaimer: 'AXM Radar apoya tu debida diligencia con fuentes públicas. No es asesoría legal ni sustituye tu programa de cumplimiento.',
}

/* Proveedores ficticios para la demostración del hero. Los motivos imitan lo que muestra AXM Radar. */
export const RADAR_DEMO = [
  {
    name: 'Maquinados Ficticios del Norte',
    light: 'rojo',
    score: 95,
    reason: 'Su RFC aparece en la 69-B del SAT como definitivo.',
    source: 'SAT 69-B',
    match: 'Por RFC',
    todo: 'Revisa si deduces facturas suyas y consúltalo con tu contador.',
  },
  {
    name: 'Transportes Ejemplo de Apodaca',
    light: 'amarillo',
    score: 60,
    reason: 'Su RFC aparece en la 69-B como presunto: el SAT todavía no resuelve.',
    source: 'SAT 69-B',
    match: 'Por RFC',
    todo: 'Pregúntale si ya presentó su aclaración y revisa el siguiente listado.',
  },
  {
    name: 'Empaques Demo Monterrey',
    light: 'amarillo',
    score: 45,
    reason: 'Su dominio no tiene SPF ni DMARC: calificación F.',
    source: 'Ciberseguridad del dominio',
    match: 'Por dominio',
    todo: 'Confirma por teléfono cualquier cambio de cuenta bancaria que te pida por correo.',
  },
  {
    name: 'Resinas Prueba del Bajío',
    light: 'verde',
    score: 15,
    reason: 'Estuvo en la 69-B y quedó desvirtuado.',
    source: 'SAT 69-B',
    match: 'Por RFC',
    todo: 'Nada pendiente. Queda en el historial.',
  },
  {
    name: 'Herrajes Ilustrativos',
    light: 'verde',
    score: 0,
    reason: 'Sin coincidencias en la 69-B ni en la Consolidated Screening List.',
    source: 'Cruce completo',
    match: null,
    todo: 'Nada pendiente.',
  },
]

/* ---------- Servicio gratuito ---------- */
export const SCAN = {
  href: `${SITE_URL}scan/`,
  badge: 'Gratis, sin registro, en español e inglés',
  title: '¿Qué tan fácil es suplantar tu dominio?',
  desc: 'AXM Scan revisa cualquier dominio con información pública, como lo haría un atacante, y te da una nota de la A a la F con cómo arreglar cada punto y el registro DNS sugerido.',
  checks: [
    'Correo: SPF, DMARC, DKIM y MTA-STS',
    'DNSSEC, CAA y servidores de nombres',
    'Subdominios expuestos y secuestrables',
    'Caducidad, bloqueo y dominios parecidos',
  ],
}

/* Página aparte con todo lo gratuito, lo de Monterrey y las demos */
export const TOOLS_PAGE = { href: `${SITE_URL}herramientas/`, count: 8 }

export const LOCKCHECK = {
  href: `${SITE_URL}lockcheck/`,
  badge: 'También gratis, para equipos de desarrollo',
  title: 'AXM Lockcheck: ¿tu proyecto instaló un paquete comprometido?',
  desc: 'Arrastra tu package-lock.json, yarn.lock, pnpm-lock.yaml o requirements.txt y descubre al momento malware conocido, vulnerabilidades, versiones recién publicadas y nombres falsificados. El archivo no sale de tu navegador.',
  cta: 'Revisar mis dependencias',
}

/* ---------- Servicios ---------- */
export const SERVICES = [
  {
    id: 'pipelines',
    price: { USD: 1500, MXN: 27000 },
    time: '2 a 4 semanas',
    scope: 'Hasta 3 fuentes de datos hacia un destino, con reintentos, cola de errores y observabilidad.',
    out: 'más de 3 fuentes, migraciones de datos históricos y operación continua.',
    title: 'Pipelines y motores de datos',
    desc: 'Ingesta de eventos, colas, deduplicación y almacenamiento analítico, diseñados para que cada dato pueda explicar de dónde viene.',
    gets: ['Pipeline en marcha con reintentos y cola de errores', 'Métricas y trazas desde el primer día', 'Documentación para operarlo sin mí'],
    proof: { label: 'TaQ', href: 'https://github.com/AXM-DEVs/TaQ' },
  },
  {
    id: 'vigilancia',
    price: { USD: 600, MXN: 11000 },
    time: '1 a 2 semanas',
    scope: 'Arranque con hasta 5 marcas o dominios vigilados, reglas versionadas y flujo de revisión.',
    out: 'más de 5 entidades vigiladas, nuevos conectores y acciones automáticas.',
    title: 'Vigilancia de marca y dominios',
    desc: 'Monitorización defensiva de marcas, dominios y organizaciones con fuentes públicas, reglas que se pueden leer y revisión humana.',
    gets: ['Listas vigiladas y reglas versionadas', 'Hallazgos que una persona revisa y aprueba', 'Registro de por qué saltó cada alerta'],
    proof: { label: 'TaQ y Retro', href: 'https://github.com/AXM-D/retro' },
  },
  {
    id: 'backends',
    price: { USD: 1200, MXN: 22000 },
    time: '2 a 3 semanas',
    scope: 'API documentada con OpenAPI, hasta unos 8 endpoints, métricas y runbook.',
    out: 'interfaz web, autenticación de terceros y más de 8 endpoints.',
    title: 'Backends y APIs',
    desc: 'Servicios en Rust y Python con observabilidad incluida: sabes qué hace el sistema y por qué falla cuando falla.',
    gets: ['API documentada con OpenAPI', 'Métricas, trazas y comprobaciones de salud', 'Runbook de operación'],
    proof: { label: 'taq-api', href: 'https://github.com/AXM-DEVs/TaQ' },
  },
  {
    id: 'auditoria',
    price: { USD: 450, MXN: 8500 },
    time: '1 semana',
    scope: 'Un sistema y hasta 3 repositorios: mapa, riesgos priorizados y plan de acción.',
    out: 'más de 3 repositorios y la ejecución de las correcciones.',
    title: 'Auditoría de arquitectura',
    desc: 'Revisión y documentación de un sistema que ya existe, para saber qué hay, qué falta y qué arreglar primero.',
    gets: ['Mapa del sistema y diagramas', 'Riesgos ordenados por prioridad', 'Plan de qué arreglar primero'],
    proof: { label: 'Project Analyzer', href: 'https://github.com/AXM-DEVs/project-analyzer' },
  },
  {
    id: 'equipos',
    price: { USD: 350, MXN: 6500 },
    time: '1 semana',
    scope: 'Hasta 5 equipos Windows: tu marca aplicada, contraseñas migradas a una bóveda cifrada y protecciones básicas instaladas.',
    out: 'más de 5 equipos, administración remota continua, filtrado de red y listas blancas de aplicaciones.',
    title: 'Identidad y seguridad en equipos',
    desc: 'Los equipos de tu empresa con tu marca y lo básico de seguridad bien hecho: las contraseñas salen del Excel, las claves no se cuelan en el código y nadie borra lo que no debe por accidente.',
    gets: [
      'Fondo, pantalla de bloqueo, iconos, terminal y navegador con tu marca, con scripts para deshacerlo',
      'Contraseñas migradas a una bóveda cifrada, con informe de las débiles y repetidas',
      'Escáner de secretos antes de cada commit y bloqueo de comandos destructivos en asistentes de IA',
    ],
    /* Sin repositorio público: se enseña funcionando en la llamada. */
    demo: 'Lo ves funcionando en la primera llamada',
  },
]

/* Soporte después de la entrega: el monto final depende del tamaño y la criticidad del sistema. */
export const MONTHLY = {
  title: 'Soporte mensual',
  price: { USD: 150, MXN: 2800 },
  desc: 'Hasta 4 horas al mes de ajustes, revisión y atención de fallos después de la entrega. El monto final se acuerda según qué sistema se mantiene y qué tan crítico es.',
}

/* ---------- Proceso (es una secuencia real: por eso va numerada) ---------- */
export const PROCESS = [
  { t: 'Me cuentas el problema', d: 'Un email con lo que necesitas. Si encaja, agendamos una llamada de 30 minutos sin costo. Te respondo yo, no un formulario.' },
  { t: 'Propuesta por escrito', d: 'Alcance, entregables y lo que queda fuera. Si no puedo ayudarte, te lo digo antes de empezar.' },
  { t: 'Entregas pequeñas', d: 'Construyo por partes que puedes ver y probar. El código es tuyo desde el primer commit.' },
  { t: 'Entrega y operación', d: 'Documentación, métricas y un runbook para que el sistema no dependa de mí.' },
]

/* ---------- TaQ. Fuente: README, PRODUCT.md y CONTEXTO_PROYECTO.md del repositorio ---------- */
export const STAGES = [
  {
    id: 'ingerir',
    label: 'Ingerir',
    title: 'Fuentes públicas en una sola tubería',
    body: 'Conectores para Wikimedia (SSE), Bluesky Jetstream (WebSocket) y RSS configurable alimentan un único pipeline. Cada evento se normaliza con un id estable blake3, se deduplica en una ventana temporal y se publica en Redpanda. Si falla, va a una cola de errores con replay controlado.',
    code: ['taq-ingest', 'taq-ingestd', 'taq-connector-*', 'taq-dlq-replay'],
  },
  {
    id: 'contextualizar',
    label: 'Contextualizar',
    title: 'Lo que importa a cada cliente',
    body: 'Cada señal se compara con listas vigiladas de marcas, dominios y organizaciones, versionadas por inquilino. El contexto se guarda en PostgreSQL en la misma transacción que la evaluación.',
    code: ['taq-api', 'taq-state', 'PostgreSQL'],
  },
  {
    id: 'inferir',
    label: 'Inferir',
    title: 'Reglas que se pueden leer',
    body: 'Reglas versionadas y explicables deciden qué patrón se detectó y por qué. Cada evaluación queda registrada para poder auditarla después.',
    code: ['taq-api', 'reglas versionadas'],
  },
  {
    id: 'coordinar',
    label: 'Coordinar',
    title: 'Una persona aprueba antes de actuar',
    body: 'Los resultados se convierten en hallazgos revisables. Las acciones aprobadas solo se escriben en un outbox: esta versión no ejecuta efectos externos por su cuenta.',
    code: ['hallazgos', 'aprobaciones', 'outbox', 'taqctl'],
  },
  {
    id: 'aprender',
    label: 'Aprender',
    title: 'El feedback propone, no impone',
    body: 'La retroalimentación genera datasets y muestras inmutables que sugieren mejoras. Ningún cambio se aplica solo: todo pasa por revisión.',
    code: ['feedback', 'datasets', 'auditoría'],
  },
]

export const ARCHITECTURE = [
  { k: 'Fuentes', v: 'Wikimedia, Bluesky, RSS' },
  { k: 'Ingesta', v: 'taq-ingestd' },
  { k: 'Transporte', v: 'Redpanda' },
  { k: 'Estado', v: 'PostgreSQL, ClickHouse' },
  { k: 'Producto', v: 'taq-api, taqctl' },
]

export const STACK = ['Rust', 'Tokio', 'Redpanda / Kafka', 'ClickHouse', 'PostgreSQL', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Docker Compose']

export const STATUS = {
  today: [
    'Conectores RSS, Wikimedia y Bluesky con cursores durables',
    'Normalización, deduplicación, cola de errores y replay',
    'Contexto por inquilino, reglas, hallazgos y outbox',
    'API, CLI (taqctl) y observabilidad local',
  ],
  next: [
    'CI de extremo a extremo y recuperación ensayada',
    'Migraciones y operación de servicios',
    'TLS, gestión de secretos, retención y SBOM',
    'Medición de calidad y de carga antes de abrirlo',
  ],
}

/* ---------- Proyectos ---------- */
export const PROJECTS = [
  {
    name: 'Retro',
    kind: 'Defensa activa',
    desc: 'Plataforma local de defensa activa: honeypots SSH y HTTP detectan atacantes, OSINT construye su perfil y tú decides si bloquear, reportar o exportar. Sin nube.',
    stack: 'Python, FastAPI, React, SQLite',
    href: 'https://github.com/AXM-D/retro',
    status: 'v0.1.0',
  },
  {
    name: 'Project Analyzer',
    kind: 'Arquitectura',
    desc: 'Analiza cualquier código fuente y genera documentación de arquitectura, diagramas y un mapa navegable del proyecto.',
    stack: 'Python, HTML, CLI',
    href: 'https://github.com/AXM-DEVs/project-analyzer',
    status: 'v1.1.0',
  },
  {
    name: 'TaQ Engine 1.x',
    kind: 'Generación anterior',
    desc: 'Primera versión del motor, en Python: playbooks YAML, scoring multifactor y consultas en lenguaje natural sobre una API REST. La base que llevó a TaQ.',
    stack: 'Python, FastAPI, SQLAlchemy',
    href: 'https://github.com/AXM-DEVs/taq-engine',
    status: 'Archivado',
  },
]

/* ---------- Principios ---------- */
export const PRINCIPLES = [
  { t: 'Evidencia antes que promesas', d: 'Nada se anuncia como listo hasta que está medido y validado.' },
  { t: 'Trazable de punta a punta', d: 'Cada resultado puede explicar de dónde vino y por qué.' },
  { t: 'Personas en el circuito', d: 'La automatización propone. Las decisiones importantes las aprueba alguien.' },
  { t: 'Uso defensivo', d: 'Información pública, para proteger. No hago trabajo ofensivo.' },
]

/* ---------- Preguntas ---------- */
export const FAQ = [
  {
    q: '¿Qué es AXM?',
    a: 'AXM es una startup de Monterrey de datos y seguridad defensiva. Su producto es AXM Radar, que vigila si los proveedores de una empresa aparecen en la lista 69-B del SAT o en las listas de sanciones y restricciones de EE. UU. También hace proyectos a medida (pipelines de datos, vigilancia de marca, backends en Rust y Python) y es el autor de TaQ, un motor de inteligencia contextual en desarrollo.',
  },
  {
    q: '¿AXM Radar ya funciona?',
    a: 'La parte central sí: cruce contra la 69-B del SAT y la Consolidated Screening List por RFC y por nombre, calificación de ciberseguridad del dominio, tablero y reporte por proveedor. Todavía no hay clientes que paguen; por eso el piloto es gratis. Las noticias adversas, la lista UFLPA y las alertas por correo siguen en construcción.',
  },
  {
    q: '¿Una coincidencia significa que mi proveedor es culpable?',
    a: 'No. Una coincidencia por nombre parecido puede ser otra empresa. AXM Radar dice si salió por RFC, por nombre exacto o por nombre parecido, enlaza la fuente oficial y deja que una persona decida. No es asesoría legal.',
  },
  {
    q: '¿Qué pasa con la lista de proveedores que mando?',
    a: 'Se usa solo para tu piloto, no se comparte y se borra cuando lo pidas. Se cruza contra fuentes públicas: la 69-B del SAT, la Consolidated Screening List de EE. UU. y el DNS público del dominio de cada proveedor.',
  },
  {
    q: '¿Con quién voy a hablar?',
    a: 'Conmigo. AXM es un estudio de una sola persona: quien te responde es quien diseña y escribe el código. No hay comerciales ni intermediarios.',
  },
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: `Cada servicio tiene un paquete de precio fijo, publicado en esta página: desde ${both(minPrice)} hasta ${both(maxPrice)}. Lo que quede fuera del paquete se cotiza por escrito antes de empezar.`,
  },
  {
    q: '¿La primera llamada tiene costo?',
    a: 'No. La llamada inicial de 30 minutos es gratis y sin compromiso: sirve para que me cuentes el problema y yo te diga si puedo ayudarte y con qué paquete.',
  },
  {
    q: '¿Qué pasa después de entregar?',
    a: `Entregas con documentación y runbook para que el sistema no dependa de mí. Si quieres soporte, hay un plan mensual de hasta 4 horas desde ${bothMoney(MONTHLY.price)}; el monto final depende de qué sistema es y qué tan crítico.`,
  },
  {
    q: '¿Emites factura?',
    a: 'Por ahora no. El precio publicado es el precio final.',
  },
  {
    q: '¿Puedo usar o contratar TaQ ya?',
    a: 'Todavía no. TaQ está en desarrollo y no es un servicio público. Lo que sí puedes encargar es trabajo a medida con las mismas piezas y la misma forma de construir.',
  },
  {
    q: '¿AXM Scan es gratis de verdad?',
    a: 'Sí. No pide registro ni correo y no hay versión de pago escondida. Corre en tu navegador con información pública (DNS, certificados y registro del dominio) y no guarda qué dominios revisas. Si el informe muestra problemas y quieres ayuda, ahí entra el trabajo pagado.',
  },
  {
    q: '¿Haces pentesting o seguridad ofensiva?',
    a: 'No. Trabajo solo en el lado defensivo y con información pública: vigilar tu marca, tus dominios y tu organización para que te enteres antes.',
  },
  {
    q: '¿Con qué tecnologías trabajas?',
    a: 'Sobre todo Rust y Python. Para datos: Redpanda o Kafka, ClickHouse y PostgreSQL. Para saber qué pasa dentro: OpenTelemetry, Prometheus y Grafana. Si tu sistema usa otra cosa, lo hablamos.',
  },
  {
    q: '¿Cómo empezamos?',
    a: 'Escríbeme a axm.central@outlook.com con el problema, lo que ya tienes y cuándo lo necesitas. A partir de ahí te digo si puedo ayudarte y cómo; la primera llamada de 30 minutos no tiene costo.',
  },
]

/* Temas para preparar el email de contacto */
export const TOPICS = [{ id: 'radar', label: 'Piloto de AXM Radar' }, ...SERVICES.map((s) => ({ id: s.id, label: s.title })), { id: 'otro', label: 'Otra cosa' }]

/* ---------- Precios ---------- */
export const CURRENCIES = ['USD', 'MXN']

export function formatMoney(value, currency) {
  return `${new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 }).format(value)} ${currency}`
}

export function minPrice(currency) {
  return Math.min(...SERVICES.map((s) => s.price[currency]))
}

export function maxPrice(currency) {
  return Math.max(...SERVICES.map((s) => s.price[currency]))
}

/* «450 USD (8,500 MXN)» */
function bothMoney(price) {
  return `${formatMoney(price.USD, 'USD')} (${formatMoney(price.MXN, 'MXN')})`
}
function both(fn) {
  return bothMoney({ USD: fn('USD'), MXN: fn('MXN') })
}
