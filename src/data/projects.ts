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
    slug: "lct-web",
    name: "LCT Global — Web",
    tagline: "Rediseño del sitio corporativo",
    problem: "El sitio corporativo necesitaba una presentación actual de la marca, sus servicios y su portafolio.",
    solution:
      "Rediseño completo de la interfaz: héroe con partículas WebGL, animaciones fluidas, secciones de servicios y portafolio, páginas de empresa y páginas legales.",
    role: "Desarrollador front-end en LCT Global — diseño e implementación de la interfaz.",
    tech: ["React 19", "Vite", "Framer Motion", "Three.js", "Tailwind CSS"],
    kind: "Web · Front-end",
    category: "professional",
    repo: null,
    client: "LCT Global",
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
    slug: "copiloto-llamada",
    name: "Copiloto de Llamada",
    tagline: "Asistente de IA en tiempo real para videollamadas",
    problem: "Durante una llamada no siempre hay tiempo de buscar la respuesta a una pregunta técnica.",
    solution:
      "App de escritorio para Windows que captura el audio del sistema (WASAPI loopback), lo transcribe localmente en la GPU, detecta el fin de cada pregunta por la pausa y muestra una respuesta generada por IA en una ventana flotante, con hilos separados para no congelar la interfaz.",
    role: "Desarrollador — proyecto personal, audio en tiempo real e integración con IA.",
    tech: ["Python", "faster-whisper", "PySide6", "webrtcvad", "Gemini API"],
    kind: "IA · Escritorio",
    category: "personal",
    repo: "https://github.com/AroxArth/copiloto-llamada",
    client: "Proyecto personal",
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
