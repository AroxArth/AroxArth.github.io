export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  tech: string[];
  /** "web" | "desktop" | "mobile" | "ai" — drives the little category label. */
  kind: string;
  /** Which group the card lives under. */
  category: "professional" | "personal";
  /** Public repo URL, or null for private client work. */
  repo: string | null;
  /** Company / client the project was built for. */
  client: string;
  /** Screenshot image paths. Empty for now — user will add real captures. */
  images: string[];
}

export const projects: Project[] = [
  {
    slug: "sisges-sssr",
    name: "Sisges SSSR",
    tagline: "Sistema de Gestión de Salud y Pensiones",
    description:
      "Reescritura completa, desde cero, de un sistema legado en VB6 del año 2000 que ya no tenía soporte. Cubre aportes, movimientos, procesos (cheques, egresos, devoluciones), cierres, cuentas bancarias y contables, y control de asociados con roles y permisos. Incluye un pipeline de migración de datos por fases desde el sistema antiguo.",
    role: "Arquitecto y desarrollador full-stack — sistema construido desde cero según las directrices de Solidaridad Sacerdotal Santa Rosa.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Prisma", "PostgreSQL"],
    kind: "Full-stack · Modernización de legacy",
    category: "professional",
    repo: null,
    client: "SSSR — Solidaridad Sacerdotal Santa Rosa",
    images: [],
  },
  {
    slug: "sisbascula",
    name: "SisBáscula",
    tagline: "Pesaje de camiones en tiempo real",
    description:
      "Aplicación de escritorio para controlar el pesaje de camiones de carga: peso de entrada y salida, tara, y trazabilidad de qué vehículo llegó, cuánto se quedó y con cuánto salió. Se conecta a una balanza física por TCP (incluye un simulador para probar sin hardware), con reportes en Excel, respaldos y base de datos cifrada.",
    role: "Desarrollador — arquitectura basada en interfaces, integración con hardware por TCP.",
    tech: [".NET 10 MAUI", "Blazor Hybrid", "MudBlazor", "C#", "SQLite (cifrado)", "ClosedXML"],
    kind: "Escritorio · Integración con hardware",
    category: "professional",
    repo: null,
    client: "SISSAC",
    images: [],
  },
  {
    slug: "washclaw",
    name: "WashClaw",
    tagline: "SaaS multi-tenant para autolavados",
    description:
      "Plataforma SaaS con aislamiento total de datos por empresa (multi-tenant) para la gestión integral de autolavados: órdenes de lavado, caja, comprobantes, inventario, suscripciones, finanzas, comisiones y propinas del personal. Desarrollada con Spec-Driven Development y cubierta por tests unitarios y E2E.",
    role: "Desarrollador full-stack — arquitectura multi-tenant, testing y despliegue con Docker.",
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
    tagline: "Rediseño del sitio corporativo, desde cero",
    description:
      "Rediseño completo del sitio web corporativo de LCT Global. Interfaz moderna con campos de partículas WebGL en el héroe, animaciones fluidas, secciones de servicios y portafolio, páginas de empresa y páginas legales. Enfocado en identidad de marca y una experiencia pulida.",
    role: "Desarrollador front-end — diseño e implementación de toda la interfaz.",
    tech: ["React 19", "Vite", "Framer Motion", "Three.js", "Tailwind CSS"],
    kind: "Web · Front-end",
    category: "professional",
    repo: null,
    client: "LCT Global",
    images: [],
  },
  {
    slug: "carlos-ayasta-web",
    name: "Carlos Ayasta — Web",
    tagline: "Sitio de fotografía documental con libros, blog y financiación colectiva",
    description:
      "Sitio web para un fotógrafo documental y autor: portafolio, libros digitales, blog y páginas de financiación colectiva para sus proyectos culturales. Contenido gestionado con colecciones tipadas de Markdown, imágenes optimizadas en el build (WebP con srcset), animaciones de scroll y tipografías autoalojadas. Cuenta con un proyecto compañero para preparar y subir el contenido.",
    role: "Desarrollador — diseño, implementación y entrega del sitio completo.",
    tech: ["Astro", "TypeScript", "Tailwind CSS v4", "GSAP", "Netlify"],
    kind: "Web · Sitio de contenido",
    category: "professional",
    repo: null,
    client: "Carlos Ayasta",
    images: [],
  },
  {
    slug: "notipay",
    name: "NotiPay",
    tagline: "Confirmación de pagos Yape por voz, anti-fraude",
    description:
      "App Android que anuncia por voz cada pago recibido en Yape, leyendo la notificación oficial. Resuelve un fraude real en Perú: apps falsas que simulan un pago para engañar al vendedor. Guarda historial local filtrable por día, mes o año, con totales.",
    role: "Desarrollador — proyecto personal, de la idea al prototipo funcional (APK).",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Coroutines"],
    kind: "Móvil · Android",
    category: "personal",
    repo: "https://github.com/AroxArth/NotiPay",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "meet-matic",
    name: "meet-matic",
    tagline: "Transcripción de reuniones 100% local",
    description:
      "Transcribe reuniones en tiempo real y de forma totalmente local: el audio nunca sale de tu PC. Separa hablantes por fuente (tu micrófono vs. participantes) y exporta a Markdown listo para procesar con IA. Sin internet tras la descarga inicial del modelo.",
    role: "Desarrollador — proyecto personal, privacidad como característica central.",
    tech: ["Python", "faster-whisper", "CustomTkinter", "VAD"],
    kind: "IA · Escritorio",
    category: "personal",
    repo: "https://github.com/AroxArth/meet-matic",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "tattooview",
    name: "TattooView",
    tagline: "Prueba un tatuaje sobre un brazo en 3D antes de tatuarte",
    description:
      "Editor 3D que corre por completo en el navegador: subes un diseño, haces clic sobre la piel y se proyecta sobre la geometría real del brazo, no como una imagen plana. Permite ajustar tamaño en centímetros, rotación, espejo, estiramiento, tono de piel y profundidad de tinta, tomar fotos y guardar la sesión para enviarla al tatuador. Interfaz en español e inglés, con deshacer y rehacer. Desarrollada con Spec-Driven Development (OpenSpec).",
    role: "Desarrollador — proyecto personal, proyección de calcomanías 3D y flujo de especificaciones.",
    tech: ["React 19", "TypeScript", "Vite", "three.js", "React Three Fiber", "Tailwind CSS 4", "zustand"],
    kind: "Web · 3D",
    category: "personal",
    repo: "https://github.com/AroxArth/TattoView",
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "tarjeta-mascotas-nfc",
    name: "Tarjeta Mascotas NFC",
    tagline: "Perfiles digitales para mascotas, abiertos con un sticker NFC",
    description:
      "Perfiles de identificación para mascotas que se abren al acercar el celular a un sticker NFC del collar. Cada mascota tiene su propia dirección dentro de un mismo dominio, con galería de fotos, datos, estado de perdida y contacto directo por WhatsApp (incluida la opción de compartir la ubicación). Sin backend: el build genera un HTML por mascota y añadir una nueva solo requiere un archivo de configuración.",
    role: "Desarrollador — proyecto personal, de la idea al despliegue.",
    tech: ["React 19", "Vite", "TypeScript", "Tailwind CSS 4", "Netlify"],
    kind: "Web · Front-end",
    category: "personal",
    repo: null,
    client: "Proyecto personal",
    images: [],
  },
  {
    slug: "copiloto-llamada",
    name: "Copiloto de Llamada",
    tagline: "Copiloto de IA en tiempo real para videollamadas",
    description:
      "Aplicación de escritorio para Windows que captura el audio del sistema, lo transcribe localmente en la GPU, detecta cuándo termina una pregunta por la pausa y muestra en una ventana flotante una respuesta generada por IA en streaming. Captura mediante WASAPI loopback, hilos separados para que la interfaz no se congele y opción de ocultar la ventana en pantalla compartida.",
    role: "Desarrollador — proyecto personal, audio en tiempo real e integración con IA.",
    tech: ["Python", "faster-whisper", "PySide6", "webrtcvad", "Gemini API"],
    kind: "IA · Escritorio",
    category: "personal",
    repo: "https://github.com/AroxArth/copiloto-llamada",
    client: "Proyecto personal",
    images: [],
  },
];
