import type { IconType } from 'react-icons'
import {
  FaCode,
  FaDatabase,
  FaDocker,
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaMobileAlt,
  FaPhoneAlt,
  FaServer,
  FaTools,
  FaWhatsapp,
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

import logoAranda from '@/assets/images/logo-aranda.webp'
import logoUnal from '@/assets/logo_unal.png'
import logoRoiback from '@/assets/images/logo-roiback.svg'
import asec from '@/assets/images/projects/asec.png'
import bq_hotels from '@/assets/images/projects/bq.png'
import clothing from '@/assets/images/projects/clothing.png'
import contabdsi from '@/assets/images/projects/contabdsi.png'
import crm from '@/assets/images/projects/crm.png'
import daisy_bots from '@/assets/images/projects/daisy-bots.png'
import dracardona from '@/assets/images/projects/dracardona.png'
import geoportal from '@/assets/images/projects/geoportal.png'
import punto_c from '@/assets/images/projects/punto-c.png'
import sismico from '@/assets/images/projects/sismico.png'

/* ------------------------------------
-------------- PERFIL -----------------
-------------------------------------- */

export const profile = {
  name: 'Juan Trejos',
  role: 'Administrador de sistemas, desarrollador de software',
  tagline: 'Diseño y desarrollo software a la medida.',
}

/* ------------------------------------
------------ SECCIONES ----------------
-------------------------------------- */

export type Section = { id: string; label: string; title?: string; hidden?: boolean }

/** Single source of truth for the section ids, labels and page order */
export const sections = {
  about: { id: 'sobre-mi', label: 'Sobre mí' },
  expertise: { id: 'experticia', label: 'Experticia', title: 'Servicios' },
  experience: { id: 'experiencia', label: 'Experiencia' },
  projects: { id: 'proyectos', label: 'Proyectos', title: 'Proyectos destacados' },
  // hidden: true oculta la sección (y por tanto su entrada en el menú)
  skills: { id: 'habilidades', label: 'Habilidades', hidden: true },
  contact: { id: 'contacto', label: 'Contacto' },
} satisfies Record<string, Section>

/**
 * Secciones que aparecen en el menú del header, en este orden.
 * "Experticia" queda fuera a propósito: visualmente va dentro del bloque de "Sobre mí".
 */
const navSectionKeys = ['about', 'projects', 'experience', 'contact'] as const

export const navItems: Section[] = navSectionKeys.map((key) => sections[key])

/* ------------------------------------
----------- REDES SOCIALES ------------
-------------------------------------- */

export type SocialLink = {
  label: string
  url: string
  Icon: IconType
  external?: boolean
  /** hidden: true conserva el enlace pero no lo muestra en la cabecera */
  hidden?: boolean
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/jctrejosi', Icon: FaGithub, external: true },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/juan-carlos-trejos-iglesias-26605b142/',
    Icon: FaLinkedin,
    external: true,
  },
  { label: 'X', url: 'https://x.com/JuanKTrejosI', Icon: FaXTwitter, external: true, hidden: true },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/jcti_jk/',
    Icon: FaInstagram,
    external: true,
  },
  { label: 'Email', url: 'mailto:jctrejosi@unal.edu.co', Icon: FaEnvelope, hidden: true },
]

/* ------------------------------------
------------- SOBRE MÍ ----------------
-------------------------------------- */

export type AboutSegment = {
  text: string
  href?: string
  external?: boolean
}

export type AboutParagraph = {
  segments: AboutSegment[]
  variant?: 'accent'
}

export const about: AboutParagraph[] = [
  {
    segments: [
      {
        text: 'Ofrezco soluciones tecnológicas para pequeñas y medianas empresas que buscan modernizar sus operaciones, optimizar recursos, mejorar su gestión y ampliar sus oportunidades comerciales. Desarrollo e implemento herramientas que permiten digitalizar procesos empresariales, gestionar operaciones, automatizar tareas y fortalecer la presencia de los negocios en el entorno digital.',
      },
    ],
  },
  {
    segments: [
      { text: 'Cuento con un portafolio de soluciones que incluye ' },
      { text: 'sistemas ERP y contables', href: 'https://finances.jcti.xyz/', external: true },
      { text: ', ' },
      {
        text: 'plataformas de comercio electrónico',
        href: 'https://clothing.jcti.xyz/',
        external: true,
      },
      { text: ', ' },
      {
        text: 'sistemas de reservas (booking)',
        href: 'https://restaurante.jcti.xyz/',
        external: true,
      },
      { text: ', ' },
      { text: 'CRM', href: 'https://crm.jcti.xyz/', external: true },
      { text: ', ' },
      { text: 'aplicaciones web y móviles', href: 'https://www.jcti.xyz/#proyectos' },
      {
        text: ', entre otras herramientas empresariales. Estas soluciones pueden contratarse e implementarse según las necesidades de cada negocio, mediante licencias, suscripciones SaaS o desarrollos personalizados.',
      },
    ],
  },
  {
    segments: [
      {
        text: 'También ofrezco servicios de integración, adaptación y desarrollo de software a la medida, acompañando a cada empresa desde la identificación de sus necesidades hasta la implementación y puesta en marcha de sus soluciones tecnológicas.',
      },
    ],
  },
  {
    segments: [
      {
        text: 'Tú lo imaginas; yo lo hago real.',
      },
    ],
    variant: 'accent',
  },
  {
    segments: [
      {
        text: 'Más allá de este script ajustado con IA, me gustan las matemáticas, la estadística y sobre todo el arte; me gusta capturar la esencia de las ideas y crear una solución tecnológica que se adapte a tus necesidades.',
      },
    ],
  },
]

/* ------------------------------------
----------- EXPERTICIA ----------------
-------------------------------------- */

export type ServiceDetail = {
  intro: string
  includes: string[]
  outcome: string
}

export type ExpertiseItem = {
  Icon: IconType
  title: string
  description: string
  detail: ServiceDetail
}

export const expertise: ExpertiseItem[] = [
  {
    Icon: FaCode,
    title: 'Software a la medida',
    description:
      'Sistemas hechos para tu operación: automatizamos procesos, integramos tus herramientas y construimos solo lo que tu negocio necesita, sin pagar por funciones que no usas.',
    detail: {
      intro:
        'Analizamos cómo trabaja tu equipo, detectamos los cuellos de botella y construimos el sistema que resuelve el problema real. Una solución propia, que se adapta a tus procesos y crece contigo.',
      includes: [
        'Análisis de procesos y definición del alcance',
        'Desarrollo e integración con tus sistemas actuales',
        'Automatización de tareas repetitivas',
        'Documentación, capacitación y soporte',
      ],
      outcome: 'Menos trabajo manual, menos errores y una operación más rápida y ordenada.',
    },
  },
  {
    Icon: FaGlobe,
    title: 'Aplicaciones web',
    description:
      'Sitios y plataformas web rápidas, seguras y fáciles de administrar: desde tu página corporativa hasta portales con pagos, reservas o paneles de administración.',
    detail: {
      intro:
        'Diseñamos y desarrollamos sitios y aplicaciones web pensadas para convertir visitantes en clientes, con una experiencia clara y una administración sencilla para tu equipo.',
      includes: [
        'Diseño a la medida y experiencia de usuario',
        'Reservas, pagos en línea y formularios',
        'Paneles de administración de contenido',
        'Optimización de velocidad y posicionamiento (SEO)',
      ],
      outcome: 'Una presencia digital profesional que atrae clientes y simplifica tu día a día.',
    },
  },
  {
    Icon: FaMobileAlt,
    title: 'Aplicaciones móviles',
    description:
      'Apps para Android e iOS que acercan tu negocio a clientes y equipo: pedidos, reservas, entregas o herramientas internas, siempre a la mano.',
    detail: {
      intro:
        'Llevamos tu operación al bolsillo de tus clientes y de tu equipo con aplicaciones móviles estables, fáciles de usar y listas para crecer.',
      includes: [
        'Apps para clientes y para uso interno',
        'Notificaciones, pagos y seguimiento en tiempo real',
        'Publicación en Play Store y App Store',
        'Mantenimiento y nuevas versiones',
      ],
      outcome: 'Más cercanía con tus clientes y un equipo que trabaja desde cualquier lugar.',
    },
  },
]

/* ------------------------------------
------- EXPERIENCIA PROFESIONAL -------
-------------------------------------- */

export type ExperienceItem = {
  name: string
  logo: string
  role: string
  description: string
  technologies: string[]
  url: string
}

export const experience: ExperienceItem[] = [
  {
    name: 'GAIA',
    logo: logoUnal,
    role: 'Investigador / Desarrollador',
    description:
      'Investigador y desarrollador en el grupo de investigación GAIA de la Universidad Nacional de Colombia, sede Manizales: desarrollo web desde cero, diseño de software, configuración de servidores y mantenimiento de aplicaciones modernas, en un grupo que construye sistemas inteligentes especializados en IA y automatización, análisis de datos, ciberseguridad y sistemas embebidos con electrónica e internet de las cosas (IoT).',
    technologies: ['php', 'laravel', 'vue', 'react', 'docker', 'linux', 'sql', 'análisis de datos'],
    url: 'https://gaia.manizales.unal.edu.co/grupo_inv/grupo-de-investigacion-en-ambientes-inteligentes-adaptativos-gaia',
  },
  {
    name: 'Aranda Software',
    logo: logoAranda,
    role: 'Frontend developer',
    description:
      'Desarrollo frontend en React con componentes reutilizables bajo Scrum y despliegues en Azure, fortaleciendo arquitectura de software y DevOps. También adquirí experiencia en el control de sistemas mediante scripts para la revisión de vulnerabilidades en dispositivos, reforzando mis conocimientos en ciberseguridad, junto con habilidades en desarrollo y maquetación web.',
    technologies: ['react', 'devops', 'azure', 'typescript', 'styled-components', 'git'],
    url: 'https://arandasoft.com/en/',
  },
  {
    name: 'Roiback Latam',
    logo: logoRoiback,
    role: 'Frontend developer',
    description:
      'Desarrollo frontend de webs de reservas para hoteles y sus motores de reservas: personalización de páginas de habitaciones, salones, eventos y restaurantes dentro del hotel, gestión de SEO para este tipo de sitios, mantenimiento y adaptación continua a los requerimientos del cliente.',
    technologies: [
      'vue',
      'python',
      'django',
      'docker',
      'ios',
      'git',
      'sass',
      'javascript',
      'google-analitycs',
    ],
    url: 'https://en.roiback.com/',
  },
]

/* ------------------------------------
---------- DESCARGAS ------------------
-------------------------------------- */

export const downloads = [{ label: 'Ver CV completo', url: '/files/cv.pdf' }]

/* ------------------------------------
------- PROYECTOS DESTACADOS ----------
-------------------------------------- */

export type Project = {
  name: string
  type: string
  image: string
  url: string
  description: string
  /** false cuando el sitio bloquea la incrustación (X-Frame-Options/CSP). */
  embed?: boolean
}

export const projects: Project[] = [
  {
    name: 'Aranda Security Compliance (ASEC)',
    type: 'Plataforma b2b',
    image: asec,
    url: 'https://arandasoft.com/productos/aranda-security-compliance/',
    embed: false,
    description:
      'Plataforma B2B para gestionar el cumplimiento en seguridad de la información: auditorías, riesgos, controles y dispositivos de TI, con el fin de demostrar y mantener el cumplimiento normativo.',
  },
  {
    name: 'Clothing ecommerce',
    type: 'Comercio electrónico',
    image: clothing,
    url: 'https://clothing.jcti.xyz',
    description:
      'Ecommerce de moda con catálogo, ofertas y novedades, carrito y compra segura, apoyado en el mismo backend de inventario, pedidos y pagos del ecommerce principal.',
  },
  {
    name: 'ERP contable',
    type: 'ERP y contabilidad',
    image: contabdsi,
    url: 'https://finances.jcti.xyz',
    embed: false,
    description:
      'ERP contable para la gestión financiera: plan de cuentas, terceros y compañías, con asistente contable de IA y migración gradual desde el sistema heredado.',
  },
  {
    name: 'Dra. Camila Cardona',
    type: 'Reservas para consultorio',
    image: dracardona,
    url: 'https://dracardona.co',
    description:
      'Sitio de reservas para consultorio odontológico: agenda de citas para pacientes, selección de servicios y panel de administración para el equipo del consultorio.',
  },
  {
    name: 'Chatbots para WhatsApp e Instagram',
    type: 'Chatbots',
    image: daisy_bots,
    url: 'https://bot-platform.jcti.xyz',
    embed: false,
    description:
      'Plataforma para crear y operar chatbots de WhatsApp e Instagram: panel web, API y webhooks para automatizar conversaciones, atención al cliente y flujos de mensajería.',
  },
  {
    name: 'Restaurantes',
    type: 'Reservas y operación',
    image: punto_c,
    url: 'https://restaurante.jcti.xyz',
    embed: false,
    description:
      'Sistema para restaurantes: carta digital, reservas de mesa y pedidos, con paneles de cocina, meseros y administración sincronizados en tiempo real.',
  },
  {
    name: 'CRM',
    type: 'Analítica y campañas',
    image: crm,
    url: 'https://crm.jcti.xyz',
    embed: false,
    description:
      'CRM con panel de clientes, analítica y campañas; la IA redacta y explica las campañas y alimenta modelos de clustering, propensión y uplift.',
  },
  {
    name: 'Geoportal SIMAC',
    type: 'Monitoreo ambiental',
    image: geoportal,
    url: 'https://geoportal.jcti.xyz',
    description:
      'Geoportal para consultar en tiempo real estaciones hidrometeorológicas, comunitarias y de calidad del aire de Caldas, con mapa interactivo, fichas técnicas y variables por estación.',
  },
  {
    name: 'Monitor sísmico',
    type: 'Respuesta a emergencias',
    image: sismico,
    url: 'https://sismico.jcti.xyz',
    description:
      'Plataforma de respuesta a sismos: mapa colaborativo de reportes de daños, necesidades y ofrecimientos, con envío por app, SMS y voz, deduplicación con IA y nodos ESP32 que operan sin conexión.',
  },
  {
    name: 'BQ hotels',
    type: 'Plataforma de reservas',
    image: bq_hotels,
    url: 'https://www.bqhoteles.com/es/',
    embed: false,
    description:
      'Web de reservas para hotel con landings por sección (habitaciones, ofertas y servicios) y un flujo de reserva integrado para consultar disponibilidad y tarifas.',
  },
]

/* ------------------------------------
----------- HABILIDADES ---------------
-------------------------------------- */

export type SkillGroup = {
  title: string
  Icon: IconType
  items: { label: string; value: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      { label: 'React', value: 90 },
      { label: 'Vue', value: 80 },
      { label: 'Angular', value: 70 },
      { label: 'JavaScript', value: 85 },
      { label: 'HTML5', value: 95 },
      { label: 'CSS', value: 90 },
      { label: 'TypeScript', value: 85 },
      { label: 'Tailwind', value: 80 },
      { label: 'CSS-Modules', value: 90 },
      { label: 'Styled-Components', value: 90 },
      { label: 'Sass', value: 90 },
      { label: 'Jest', value: 80 },
    ],
    Icon: FaCode,
  },
  {
    title: 'Backend',
    items: [
      { label: 'Python', value: 85 },
      { label: 'Node.js', value: 80 },
      { label: 'Java', value: 75 },
      { label: 'Express', value: 70 },
      { label: 'Django', value: 80 },
      { label: 'Flask', value: 80 },
      { label: 'Spring Boot', value: 60 },
      { label: 'Spring Boot Test', value: 60 },
      { label: 'Swagger', value: 85 },
      { label: 'Pytest', value: 85 },
      { label: 'REST APIs', value: 90 },
    ],
    Icon: FaServer,
  },
  {
    title: 'Bases de datos',
    items: [
      { label: 'PostgreSQL', value: 90 },
      { label: 'MySQL', value: 75 },
      { label: 'MongoDB', value: 75 },
    ],
    Icon: FaDatabase,
  },
  {
    title: 'Devops',
    items: [
      { label: 'Docker', value: 80 },
      { label: 'Linux', value: 85 },
      { label: 'CI/CD', value: 70 },
      { label: 'AWS', value: 75 },
      { label: 'Azure', value: 70 },
    ],
    Icon: FaDocker,
  },
  {
    title: 'Otras herramientas',
    items: [
      { label: 'Git', value: 90 },
      { label: 'Figma', value: 80 },
      { label: 'SonarQube', value: 80 },
      { label: 'Cypress', value: 70 },
      { label: 'scrum', value: 95 },
      { label: 'Notion', value: 70 },
      { label: 'Jira', value: 90 },
      { label: 'Postman', value: 90 },
    ],
    Icon: FaTools,
  },
]

/* ------------------------------------
------------- CONTACTO ----------------
-------------------------------------- */

export type ContactItem = {
  key: string
  title: string
  value: string
  action: string
  url: string
  Icon: IconType
  external?: boolean
}

export const contactItems: ContactItem[] = [
  {
    key: 'phone',
    title: 'Teléfono',
    value: '+57 314 885 4358',
    action: 'Llamar',
    url: 'tel:+573148854358',
    Icon: FaPhoneAlt,
  },
  {
    key: 'email',
    title: 'Email',
    value: 'jctrejosi@unal.edu.co',
    action: 'Escribir',
    url: 'mailto:jctrejosi@unal.edu.co',
    Icon: FaEnvelope,
  },
  {
    key: 'whatsapp',
    title: 'WhatsApp',
    value: '+57 314 885 4358',
    action: 'Escribir',
    // formato estándar para wa.me: https://wa.me/<number>?text=<mensaje>
    url: 'https://wa.me/3148854358?text=Hola%2C%20quiero%20hablar%20de%20un%20proyecto',
    Icon: FaWhatsapp,
    external: true,
  },
]
