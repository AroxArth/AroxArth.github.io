export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** The need or pain the project addresses. */
  problem: string;
  /** What was built to address it. */
  solution: string;
  role: string;
  tech: string[];
  /** "web" | "desktop" | "mobile" | "ai" — drives the little category label. */
  kind: string;
  /** Which group the card lives under. */
  category: "professional" | "personal";
  /** Public repo URL, or null for private client work. */
  repo: string | null;
  /** Public live site, only when it is already published. */
  url?: string;
  /**
   * Context the project was built in. Client systems are described as work done
   * at the employer, without naming confidential clients.
   */
  client: string;
  /** Screenshot image paths. Empty for now — user will add real captures. */
  images: string[];
}

export const projects: Project[] = [
  {
    slug: "sisges-sssr",
    name: "Sisges",
    tagline: "Sistema de gestión de salud y pensiones",
    problem:
      "Un sistema legado en VB6 de inicios de los 2000, sin soporte, sostenía procesos críticos de aportes, pagos y control de asociados.",
    solution:
      "Reescritura como aplicación web moderna: aportes, movimientos, procesos (cheques, egresos, devoluciones), cierres, cuentas bancarias y contables, y control de asociados con roles y permisos. Incluye una migración de datos por fases desde el sistema anterior.",
    role: "Desarrollador en el equipo de LCT Global — desarrollo full-stack y migración de datos.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Prisma", "PostgreSQL"],
    kind: "Full-stack · Modernización de legacy",
    category: "professional",
    repo: null,
    client: "Cliente del sector salud y pensiones (vía LCT Global)",
    images: [],
  },
  {
    slug: "sisbascula",
    name: "SisBáscula",
    tagline: "Pesaje de camiones en tiempo real",
    problem:
      "El control de pesaje de camiones de carga (entrada, salida y tara) necesitaba trazabilidad y lectura directa de la balanza.",
    solution:
      "Aplicación de escritorio conectada a una balanza física por TCP, con un simulador para probar sin hardware, reportes en Excel, respaldos y base de datos cifrada.",
    role: "Desarrollador en el equipo de LCT Global — arquitectura basada en interfaces e integración con hardware.",
    tech: [".NET 10 MAUI", "Blazor Hybrid", "MudBlazor", "C#", "SQLite (cifrado)", "ClosedXML"],
    kind: "Escritorio · Integración con hardware",
    category: "professional",
    repo: null,
    client: "Cliente industrial (vía LCT Global)",
    images: [],
  },
  {
    slug: "washclaw",
    name: "WashClaw",
    tagline: "SaaS multi-tenant para autolavados",
    problem:
      "Los autolavados gestionan órdenes, caja, inventario y comisiones del personal con herramientas dispersas.",
    solution:
      "Plataforma SaaS con datos aislados por empresa (multi-tenant): órdenes de lavado, caja, comprobantes, inventario, suscripciones, finanzas, comisiones y propinas. Cubierta con pruebas unitarias y E2E, y desplegada con Docker.",
    role: "Desarrollador full-stack en LCT Global — arquitectura multi-tenant, pruebas y despliegue.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL 17", "NextAuth v5", "Docker"],
    kind: "Web · SaaS",
    category: "professional",
    repo: null,
    client: "LCT Global",
    images: [],
  },
  {
    slug: "ventas-medio-comunicacion",
    name: "Sistema de ventas",
    tagline: "Ventas, contratos y facturación electrónica para un medio de comunicación",
    problem:
      "Un medio de comunicación controlaba sus ventas de publicidad en un reporte de Excel, sin trazabilidad de clientes, contratos ni facturación.",
    solution:
      "Aplicación web con ventas, contratos, productos y comentarios; registro de clientes con consulta de RUC y DNI; facturación electrónica SUNAT con detracción; roles y menús configurables, dashboard de métricas y reportes.",
    role: "Desarrollador en el equipo de LCT Global — desarrollo full-stack.",
    tech: ["NestJS 11", "React 19", "TypeScript", "Prisma", "PostgreSQL 16", "Tailwind CSS 4", "Docker"],
    kind: "Web · Sistema empresarial",
    category: "professional",
    repo: null,
    client: "Medio de comunicación (vía LCT Global)",
    images: [],
  },
  {
    slug: "pos-gastronomico",
    name: "Punto de venta gastronómico",
    tagline: "Mesas, cocina, caja, facturación e inventario en un solo sistema",
    problem:
      "Negocios gastronómicos de un mismo grupo necesitaban gestionar mesas, pedidos, caja, facturación e inventario sin mezclar su información.",
    solution:
      "Sistema multi-tenant con aislamiento por empresa a nivel de base de datos: mesas y pedidos, pantalla de cocina, turnos de caja, facturación SUNAT y guías de remisión, venta mayorista por peso e inventario multialmacén con lotes, vencimientos, lectura de código de barras y reportes en Excel.",
    role: "Desarrollador en el equipo de LCT Global — desarrollo full-stack.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL 17", "NextAuth v5", "Vitest", "Docker"],
    kind: "Web · Punto de venta",
    category: "professional",
    repo: null,
    client: "Negocios gastronómicos (vía LCT Global)",
    images: [],
  },
  {
    slug: "auditoria-ia",
    name: "Plataforma de auditoría con IA",
    tagline: "Contrasta un informe de auditoría con su evidencia y marca inconsistencias",
    problem:
      "Revisar que cada cifra y afirmación de un informe de auditoría coincida con su evidencia es un trabajo manual, lento y propenso a errores.",
    solution:
      "Plataforma web que extrae datos de PDF, Excel y Word con su ubicación exacta, ejecuta validaciones de consistencia deterministas y ofrece sugerencias de IA que siempre citan su fuente. Incluye espacio de revisión con anotaciones, planificación de auditoría (materialidad, muestreo), encargos y roles.",
    role: "Desarrollador en el equipo de LCT Global — desarrollo full-stack.",
    tech: ["NestJS 11", "React 19", "TypeScript", "Prisma", "pdf.js", "ExcelJS", "ProseMirror", "Docker"],
    kind: "Web · IA aplicada",
    category: "professional",
    repo: null,
    client: "Producto de LCT Global para firmas de auditoría",
    images: [],
  },
  {
    slug: "migracion-foxpro",
    name: "Migración de sistema administrativo",
    tagline: "De Visual FoxPro 9 a una aplicación web",
    problem:
      "Un sistema administrativo en Visual FoxPro 9 (propuestas, presupuestos, cuotas, cobranzas y facturación) ya no podía evolucionar ni usarse fuera de la oficina.",
    solution:
      "Aplicación web que reimplementa las reglas de negocio extraídas de los formularios originales, contrastadas con los datos existentes: propuestas, presupuestos, pagos, bancos, personal y reportes, con facturación SUNAT, detracción, tipo de cambio, roles y migración de usuarios.",
    role: "Desarrollador en el equipo de LCT Global — análisis del sistema legado y desarrollo.",
    tech: ["NestJS 11", "React 19", "TypeScript", "Prisma", "MySQL 8", "TanStack Query", "Docker"],
    kind: "Web · Modernización de legacy",
    category: "professional",
    repo: null,
    client: "Firma de servicios profesionales (vía LCT Global)",
    images: [],
  },
  {
    slug: "lct-web",
    name: "LCT Global — Web",
    tagline: "Rediseño del sitio corporativo",
    problem: "El sitio corporativo necesitaba una presentación actual de la marca, sus servicios y su portafolio.",
    solution:
      "Rediseño completo de la interfaz: héroe con partículas WebGL, animaciones fluidas, secciones de servicios y portafolio, páginas de empresa y páginas legales.",
    role: "Desarrollador en el equipo de LCT Global — participación en el desarrollo de la interfaz.",
    tech: ["React 19", "Vite", "Framer Motion", "Three.js", "Tailwind CSS"],
    kind: "Web · Front-end",
    category: "professional",
    repo: null,
    client: "LCT Global",
    url: "https://lctglobal.pe",
    images: [],
  },
  {
    slug: "estudio-olarte-web",
    name: "Estudio Olarte — Web",
    tagline: "Rediseño del sitio de una firma de contabilidad, auditoría y tributación",
    problem:
      "El sitio de Estudio Olarte & Asociados, hecho en WordPress, necesitaba presentar con claridad sus servicios y verse actual.",
    solution:
      "Sitio estático de 16 páginas con 11 páginas de servicios generadas desde datos de contenido, SEO por página, tema claro y oscuro con verificación de contraste WCAG, animaciones de scroll y héroe WebGL con opción de movimiento reducido. El contenido se migró desde el sitio anterior.",
    role: "Desarrollador en el equipo de LCT Global — implementación del sitio y migración de contenido.",
    tech: ["Astro 5", "TypeScript", "Tailwind CSS 4", "GSAP", "OGL (WebGL)"],
    kind: "Web · Sitio corporativo",
    category: "professional",
    repo: null,
    client: "Estudio Olarte & Asociados (vía LCT Global)",
    url: "https://estudioolarte.pe",
    images: [],
  },
  {
    slug: "carlos-ayasta-web",
    name: "Carlos Ayasta — Web",
    tagline: "Sitio de fotografía documental con libros, blog y financiación colectiva",
    problem:
      "Un fotógrafo documental y autor necesitaba un solo lugar para su portafolio, sus libros, su blog y la financiación de sus proyectos culturales.",
    solution:
      "Sitio estático con contenido en colecciones tipadas de Markdown, imágenes optimizadas en el build (WebP con srcset), animaciones de scroll y tipografías autoalojadas, más un proyecto compañero para preparar y subir el contenido.",
    role: "Desarrollador — diseño, implementación y entrega del sitio.",
    tech: ["Astro", "TypeScript", "Tailwind CSS v4", "GSAP", "Netlify"],
    kind: "Web · Sitio de contenido",
    category: "professional",
    repo: null,
    client: "Carlos Ayasta",
    url: "https://carlosayasta.com",
    images: [],
  },
  {
    slug: "tattooview",
    name: "TattooView",
    tagline: "Prueba un tatuaje sobre un brazo en 3D antes de tatuarte",
    problem: "Es difícil imaginar cómo quedará un diseño de tatuaje sobre la piel real, a escala y con su curvatura.",
    solution:
      "Editor 3D en el navegador que proyecta el diseño sobre la geometría del brazo, con tamaño en centímetros, rotación, espejo, estiramiento, tono de piel y profundidad de tinta, fotos y sesiones guardables para enviar al tatuador. Interfaz en español e inglés, con deshacer y rehacer.",
    role: "Desarrollador — proyecto personal, proyección 3D y desarrollo guiado por especificaciones (OpenSpec).",
    tech: ["React 19", "TypeScript", "Vite", "three.js", "React Three Fiber", "Tailwind CSS 4", "zustand"],
    kind: "Web · 3D",
    category: "personal",
    repo: "https://github.com/AroxArth/TattoView",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "notipay",
    name: "NotiPay",
    tagline: "Confirmación de pagos Yape por voz, anti-fraude",
    problem:
      "En Perú circulan apps falsas que simulan un pago de Yape para engañar al vendedor, que no siempre puede revisar su teléfono.",
    solution:
      "App Android que anuncia por voz cada pago recibido leyendo la notificación oficial, con historial local filtrable por día, mes o año y totales.",
    role: "Desarrollador — proyecto personal, de la idea al prototipo funcional (APK).",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Coroutines"],
    kind: "Móvil · Android",
    category: "personal",
    repo: "https://github.com/AroxArth/NotiPay",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "callassist",
    name: "CallAssist",
    tagline: "Asistente de IA en tiempo real para videollamadas",
    problem: "Durante una llamada no siempre hay tiempo de buscar la respuesta a una pregunta técnica.",
    solution:
      "App de escritorio para Windows que captura el audio del sistema (WASAPI loopback), lo transcribe localmente en la GPU, detecta el fin de cada pregunta por la pausa y muestra una respuesta generada por IA en una ventana flotante, con hilos separados para no congelar la interfaz.",
    role: "Codesarrollador junto a @FICF0X — interfaz de chat, transcripción en vivo, memoria e historial de conversaciones, y selector de audio.",
    tech: ["Python", "faster-whisper", "PySide6", "webrtcvad", "Gemini API"],
    kind: "IA · Escritorio",
    category: "personal",
    repo: "https://github.com/FICF0X/CallAssist",
    client: "Proyecto personal en equipo de dos",
    images: [],
  },
  {
    slug: "meet-matic",
    name: "meet-matic",
    tagline: "Transcripción de reuniones 100% local",
    problem: "Transcribir reuniones con servicios en la nube expone el audio y las conversaciones a terceros.",
    solution:
      "Transcripción en tiempo real que corre por completo en la PC: separa hablantes por fuente (micrófono vs. participantes) y exporta un acta en Markdown lista para procesar con IA. Sin internet tras descargar el modelo.",
    role: "Desarrollador — proyecto personal, privacidad como característica central.",
    tech: ["Python", "faster-whisper", "CustomTkinter", "VAD"],
    kind: "IA · Escritorio",
    category: "personal",
    repo: "https://github.com/AroxArth/meet-matic",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "tarjeta-mascotas-nfc",
    name: "Tarjeta Mascotas NFC",
    tagline: "Perfiles digitales para mascotas, abiertos con un sticker NFC",
    problem: "Cuando una mascota se pierde, quien la encuentra no tiene una forma rápida de contactar al dueño.",
    solution:
      "Perfiles que se abren al acercar el celular al sticker NFC del collar: galería, datos, estado de perdida y contacto directo por WhatsApp con opción de compartir ubicación. Sin backend: el build genera un HTML por mascota a partir de un archivo de configuración.",
    role: "Desarrollador — proyecto personal, de la idea al despliegue.",
    tech: ["React 19", "Vite", "TypeScript", "Tailwind CSS 4", "Netlify"],
    kind: "Web · Front-end",
    category: "personal",
    repo: null,
    client: "Proyecto personal",
    images: [],
  },
];
