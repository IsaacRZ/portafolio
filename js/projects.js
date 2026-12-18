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
    // Fuente: Documents/Business/Cementerio (README, esquema SQL, rutas de la app). Cliente anonimizado.
    id: "cementerio",
    image: "assets/projects/cementerio.svg",
    title: "Sistema de gestión para un cementerio",
    subtitle: "Software a medida · reemplazo de un sistema heredado",
    category: "sistemas",
    year: "2026",
    status: "Prototipo (pausado)",
    stack: ["C# / .NET 9", "WPF", "Next.js", "PostgreSQL 17", "EF Core", "Docker"],
    summary:
      "Clientes, contratos, lotes, difuntos, facturación y pagos en un solo sistema, en lugar de un programa viejo y difícil de mantener.",
    problem:
      "Un cementerio administraba todo con un sistema antiguo sobre SQL Server: difícil de mantener y con la información repartida.",
    solution: [
      "Levantamiento con el cliente: entrevista sobre el proceso real y cotización antes de escribir código.",
      "Base de datos PostgreSQL con clientes, contratos, propiedades (lotes), difuntos, servicios, facturas y pagos, con triggers e índices.",
      "Bitácora de auditoría (audit_log) para saber quién cambió qué.",
      "Versión de escritorio (C#/WPF con Entity Framework Core) y una segunda versión web (Next.js) con login y módulos de clientes, contratos, propiedades, facturación y panel.",
      "Script de migración de datos desde el sistema anterior.",
    ],
    human: "La administración decide; el sistema ordena la información y deja rastro de cada cambio.",
    metrics: ["10 tablas de negocio + auditoría", "2 versiones: escritorio y web"],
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

  // ---------- Universidad (Diplomado en Big Data, CUC). Repos públicos: `repo` agrega el enlace al código. ----------
  {
    id: "incofer",
    image: "assets/projects/incofer.svg",
    repo: "https://github.com/IsaacRZ/Incofer-Costa-Rica-optimization-and-demand-prediction",
    title: "Predicción de demanda del tren urbano",
    subtitle: "INCOFER · proyecto universitario (tech lead, equipo de 3)",
    category: "universidad",
    year: "2026",
    status: "Universidad",
    stack: ["Python", "PostgreSQL + TimescaleDB", "scikit-learn", "Streamlit", "Docker"],
    summary:
      "Cruza los pasajeros diarios del tren con feriados y clima para entender la demanda y predecir qué tan lleno irá.",
    problem:
      "¿Qué días y en qué condiciones se llena el tren urbano del Valle Central? Los datos existían, pero separados y sin limpiar.",
    solution: [
      "Datos abiertos de ARESEP (pasajeros diarios), feriados de Costa Rica (Nager.Date) y clima histórico (Open-Meteo) de San José, Heredia y Cartago.",
      "Limpieza automática del CSV (incluye reparar problemas de codificación) y carga de 21.874 filas a PostgreSQL con TimescaleDB.",
      "Modelos de clasificación del nivel de ocupación (regresión logística, árbol de decisión, random forest) comparados con validación cruzada y ajustados con GridSearchCV.",
      "Dashboard interactivo en Streamlit para explorar y predecir en vivo.",
    ],
    human: "Como tech lead definí la arquitectura: una clase por responsabilidad, fácil de probar por separado.",
    metrics: ["21.874 registros diarios", "3 fuentes de datos unidas"],
  },
  {
    id: "canasta",
    image: "assets/projects/canasta.svg",
    repo: "https://github.com/IsaacRZ/Proyecto-AlmacenesDatos-CanastaBasica",
    title: "Almacén de datos de la canasta básica",
    subtitle: "Almacenes de Datos · proyecto universitario",
    category: "universidad",
    year: "2026",
    status: "Universidad",
    stack: ["PySpark", "DuckDB", "Prophet", "XGBoost", "SHAP"],
    summary:
      "Un almacén de datos con más de 5 millones de filas de encuestas del INEC para entender y proyectar la canasta básica hasta 2030.",
    problem:
      "¿Cómo ha cambiado el costo de la canasta básica en Costa Rica y qué hogares son más vulnerables? La respuesta estaba repartida en encuestas de 15 años.",
    solution: [
      "Modelo dimensional (esquema estrella) con datos públicos del INEC: ENAHO 2010–2025 y ENIGH 2024.",
      "Pipeline ETL con PySpark y DuckDB: 5.411.856 filas en el almacén.",
      "Proyección de la canasta básica 2026–2030 con Prophet (error medio MAPE de 14 % en validación cruzada).",
      "Modelo XGBoost explicado con SHAP para ver qué factores pesan en la vulnerabilidad de un hogar.",
    ],
    human: "El modelo se explica, no se presenta como caja negra: SHAP muestra por qué decide lo que decide.",
    metrics: ["5,4 millones de filas", "Proyección 2026–2030"],
  },
  {
    id: "youtube",
    image: "assets/projects/youtube.svg",
    repo: "https://github.com/IsaacRZ/Proyecto-Exploracion-de-Datos-YouTube-Trending",
    title: "Qué tienen en común los videos en tendencia",
    subtitle: "Exploración de Datos · proyecto universitario en grupo",
    category: "universidad",
    year: "2026",
    status: "Universidad",
    stack: ["R", "R Markdown", "PCA", "k-means"],
    summary:
      "Análisis de videos en tendencia de YouTube en 10 países para agruparlos por vistas, interacción, duración y antigüedad.",
    problem:
      "Entre miles de videos en tendencia, ¿hay perfiles que se repiten? Sirve para pensar qué tipo de contenido funciona.",
    solution: [
      "Limpieza y análisis exploratorio completo en R, publicado como reporte HTML reproducible.",
      "Reducción de variables con PCA para comparar videos en pocas dimensiones.",
      "Clusterización con k-means, eligiendo la cantidad de grupos con los métodos del codo y la silueta.",
      "Interpretación de cada grupo como un perfil de video.",
    ],
    human: "Los grupos los interpreta una persona; el algoritmo solo propone.",
    metrics: ["10 países", "Reporte reproducible en HTML"],
  },
  {
    id: "sentimiento",
    image: "assets/projects/sentimiento.svg",
    repo: "https://github.com/IsaacRZ/Sentiment-Analysis",
    title: "¿Qué opinan tus clientes? Análisis de sentimiento",
    subtitle: "Programación II · proyecto universitario en pareja",
    category: "universidad",
    year: "2026",
    status: "Universidad",
    stack: ["Python", "Hugging Face Transformers", "VADER", "TextBlob", "spaCy", "SQL Server"],
    summary:
      "Clasifica comentarios como positivos, negativos o neutros y compara cuatro métodos distintos sobre los mismos 203 comentarios.",
    problem:
      "Leer cientos de comentarios uno por uno no escala. ¿Qué método automático conviene y cuánto difieren entre sí?",
    solution: [
      "Comentarios guardados en SQL Server y leídos desde Python.",
      "Limpieza del texto y comparación de TextBlob, VADER, spaCy + TextBlob y un modelo multilingüe BERT de Hugging Face.",
      "Gráficos comparativos, correlación entre métodos y nubes de palabras por sentimiento.",
      "Medición de precisión contra la etiqueta original de cada comentario.",
    ],
    human: "La comparación muestra que los métodos no siempre coinciden: por eso un humano revisa antes de decidir.",
    metrics: ["4 métodos comparados", "203 comentarios"],
  },
  {
    id: "smartcities",
    image: "assets/projects/smartcities.svg",
    repo: "https://github.com/IsaacRZ/Proyecto-SmartCities-BigData",
    title: "Simulación de tráfico para San José",
    subtitle: "Smart Cities · proyecto universitario de Big Data",
    category: "universidad",
    year: "2026",
    status: "Universidad",
    stack: ["SUMO", "PySpark", "PostgreSQL + TimescaleDB", "Grafana", "Docker"],
    summary:
      "Simula el tráfico de San José, calibrado con datos reales de Barcelona, y lo analiza con herramientas de Big Data.",
    problem:
      "¿Cómo probar ideas de movilidad urbana sin tocar una sola calle? Con una simulación alimentada por datos reales.",
    solution: [
      "Simulación de tráfico urbano con SUMO sobre el mapa de San José.",
      "Calibración con datos reales de tráfico de Barcelona.",
      "Resultados cargados a PostgreSQL con TimescaleDB y procesados con PySpark.",
      "Paneles de métricas en Grafana; todo levantado con Docker y comandos Make.",
    ],
    human: "La simulación apoya decisiones; no las reemplaza.",
    metrics: ["Pipeline completo: simulación → base de datos → análisis → paneles"],
  },
];

/** Categorías para los filtros (clave → etiqueta visible). */
window.CATEGORIES = {
  todos: "Todos",
  citas: "Citas",
  documentos: "Documentos y trámites",
  sistemas: "Sistemas a medida",
  ia: "Reportes con IA",
  web: "Sitios web",
  infra: "Infraestructura",
  universidad: "Universidad · Big Data",
};
