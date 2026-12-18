/**
 * Datos de los proyectos del portafolio.
 * Fuente: CVs en CV/CV/ y la nota "IA y LinkedIn - Estrategia de contenido".
 * Regla (SPEC.md): nada inventado; el estado real de cada proyecto va en `status`.
 * Para agregar un proyecto, agregar un objeto a este arreglo; main.js lo renderiza solo.
 */
window.PROJECTS = [
  {
    id: "vuce",
    image: "assets/projects/vuce.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "Trámites de exportación sin copiar y pegar",
    subtitle: "VUCE-Procomer · pipeline de documentos",
    category: "documentos",
    year: "2026",
    status: "Piloto",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    summary:
      "De facturas PDF y correos a un trámite de exportación listo para revisar. La persona solo revisa y firma.",
    problem:
      "En una agencia de aduanas, cada exportación significaba copiar a mano datos de facturas PDF y correos hacia portales de comercio exterior (VUCE, TICA). Es lento y es fácil equivocarse.",
    solution: [
      "Lee los correos por IMAP y solo acepta remitentes que pasan DMARC/DKIM. Si algo no cuadra, no lo procesa.",
      "Un parser de facturas PDF basado en reglas, validado contra facturas reales.",
      "Una app web (FastAPI) donde el operador revisa y corrige, con roles de operador y administrador.",
      "Bitácora de auditoría y política de retención alineada con la Ley 8968 de protección de datos.",
    ],
    human: "El envío final y la firma digital siempre los hace una persona, por diseño.",
    metrics: ["1.300+ pruebas automáticas en CI", "Revisión de seguridad con Claude Code: cada arreglo con su prueba de regresión"],
  },
  {
    id: "citas",
    image: "assets/projects/citas.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "Que nadie falte a la cita",
    subtitle: "BIA · plataforma de citas y recordatorios",
    category: "citas",
    year: "2025–2026",
    status: "Piloto (pre-revenue)",
    stack: ["n8n", "PostgreSQL", "Docker"],
    summary:
      "Reservas en línea, sin choques de horario, y recordatorios automáticos 24 h y 2 h antes de la cita.",
    problem:
      "Los negocios de servicios (barberías, talleres, salones) pierden plata con citas olvidadas y reservas dobles anotadas a mano o por WhatsApp.",
    solution: [
      "Enlace público de reserva conectado a la agenda.",
      "La base de datos impide dos citas en el mismo horario: no depende de que alguien se acuerde.",
      "Recordatorios automáticos 24 h y 2 h antes, sin mensajes duplicados.",
      "Alertas si algo falla y respaldos automáticos. Todo autoalojado, con costo operativo bajo.",
    ],
    human: "El dueño ve y controla la agenda; la automatización solo avisa y ordena.",
    metrics: ["Probado de punta a punta", "Autoalojado: sin pagar licencias por usuario"],
  },
  {
    id: "reportes",
    image: "assets/projects/reportes.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "Reportes de tu negocio en lenguaje humano",
    subtitle: "BIA · MVP de reportes con IA",
    category: "ia",
    year: "2026",
    status: "MVP",
    stack: ["Python", "Llama 3.3 70B (Groq)", "Salidas estructuradas", "HTML"],
    summary:
      "Tus datos se convierten en un reporte que se lee como lo explicaría una persona: qué subió, qué bajó y qué conviene revisar.",
    problem:
      "Muchas pymes tienen los datos (ventas, citas, inventario) pero nadie con tiempo para analizarlos.",
    solution: [
      "Un pipeline de datos que genera un reporte HTML en lenguaje natural.",
      "Prompts con salida estructurada: si falta un dato, el modelo lo marca y no lo inventa.",
      "Costo estimado de menos de US$0,01 por reporte con Llama 3.3 70B en Groq (estimación, no medición).",
    ],
    human: "Las cifras salen de tus datos; la IA solo las redacta y resalta.",
    metrics: ["< US$0,01 por reporte (estimado)"],
  },
  {
    id: "pragmatico",
    image: "assets/projects/pragmatico.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "Sitio web de un gastrobar",
    subtitle: "Pragmático · sitio web",
    category: "web",
    year: "2026",
    status: "Proyecto",
    stack: ["Astro", "TypeScript", "Tailwind", "Pruebas e2e"],
    summary:
      "Un sitio rápido para un restaurante, construido con la misma disciplina que un sistema empresarial.",
    problem:
      "Un negocio de comida necesita un sitio rápido, que se vea bien en el celular y que sea fácil de mantener.",
    solution: [
      "Primero la spec y las decisiones de arquitectura (ADRs); después el código.",
      "Un pull request por módulo, con CI y pruebas de punta a punta.",
      "Tres revisiones independientes antes de cada merge.",
    ],
    human: "Cada cambio lo revisa una persona antes de publicarse.",
    metrics: ["CI con pruebas e2e", "3 revisiones por merge"],
  },
  {
    id: "duas",
    image: "assets/projects/duas.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "De una grabación de 95 minutos a una spec",
    subtitle: "ConfirmacionDUAS · levantamiento de procesos",
    category: "documentos",
    year: "2026",
    status: "Análisis",
    stack: ["Análisis de procesos", "SDD", "Claude Code"],
    summary:
      "Grabé el proceso real de confirmación de DUAs y lo convertí en una especificación lista para automatizar.",
    problem:
      "Un proceso que nadie había documentado: vivía en la cabeza de quien lo hacía todos los días.",
    solution: [
      "Grabación de pantalla del proceso tal como se hace (95 minutos).",
      "Spec escrita con pasos, datos de entrada, validaciones y casos raros.",
      "Lo que no se sabe se marca [PENDIENTE]; no se inventa.",
    ],
    human: "La spec se valida con la persona que hace el trabajo antes de escribir código.",
    metrics: ["Proceso documentado de punta a punta"],
  },
  {
    id: "infra",
    image: "assets/projects/infra.svg", // ilustración propia, no captura (SPEC: sin datos de clientes)
    title: "Infraestructura empresarial en 5 países",
    subtitle: "Robert Bosch · Administrador de sistemas (2022–2025)",
    category: "infra",
    year: "2022–2025",
    status: "Experiencia",
    stack: ["Linux", "MariaDB", "Bash", "Python", "PRTG/SNMP", "Entra ID"],
    summary:
      "3,5 años a cargo de servidores, bases de datos y correo corporativo de una plataforma usada en 5 países.",
    problem:
      "Una plataforma de tickets crítica (EE. UU., México, Costa Rica, Chile y Brasil) que no podía caerse.",
    solution: [
      "Monitoreo de 15+ servidores Linux en dos redes empresariales, con alertas PRTG/SNMP antes de que el problema llegue a incidente.",
      "Recuperación automática de MariaDB tras reinicios y scripts de respaldo: cerca de 2 h de trabajo manual menos por mes.",
      "Migración del correo corporativo (Outlook a Office 365) hacia Znuny/OTRS por IMAPS con autenticación de Microsoft Entra ID.",
      "Capa de base de datos: 3 servidores MariaDB (2 de producción, 1 de staging).",
    ],
    human: "Es el mismo rigor que aplico hoy a la automatización con IA.",
    metrics: ["15+ servidores", "5 países", "~2 h/mes de trabajo manual eliminadas"],
  },
];

/** Categorías para los filtros (clave → etiqueta visible). */
window.CATEGORIES = {
  todos: "Todos",
  citas: "Citas",
  documentos: "Documentos y trámites",
  ia: "Reportes con IA",
  web: "Sitios web",
  infra: "Infraestructura",
};
