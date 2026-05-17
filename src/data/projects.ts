import type { Locale } from './i18n';
import { localizePath } from './i18n';

export type ProjectStatus = 'development' | 'active' | 'exploration';
export type ProjectKind = 'software' | 'website' | 'creative-work';

type LocalizedValue<T> = Record<Locale, T>;

export type Project = {
  slug: string;
  kind: ProjectKind;
  status: ProjectStatus;
  name: string;
  description: LocalizedValue<string>;
  features: LocalizedValue<string[]>;
  tech: string[];
  image: string;
  imageAlt: LocalizedValue<string>;
  icon: string;
  externalHref?: string;
};

export const projectStatusLabels: Record<ProjectStatus, LocalizedValue<string>> = {
  development: {
    es: 'En desarrollo',
    en: 'In development',
  },
  active: {
    es: 'Activo',
    en: 'Active',
  },
  exploration: {
    es: 'Exploración',
    en: 'Exploration',
  },
};

export const projects: Project[] = [
  {
    slug: 'liquida',
    kind: 'software',
    status: 'development',
    name: 'Liquida',
    description: {
      es: 'Liquida es una aplicación móvil enfocada en ayudar a las personas a organizar sus finanzas personales de manera simple. El objetivo es permitir el registro de ingresos, gastos y movimientos sin complicaciones, priorizando una experiencia clara y rápida.',
      en: 'Liquida is a mobile application focused on helping people organize their personal finances in a simple way. The goal is to allow income, expense, and transaction tracking without complications, prioritizing a clear and fast experience.',
    },
    features: {
      es: [
        'Registro de ingresos y gastos.',
        'Organización visual de movimientos.',
        'Interfaz simple para uso diario.',
        'Pensada para dispositivos móviles.',
      ],
      en: [
        'Income and expense tracking.',
        'Visual organization of transactions.',
        'Simple interface for everyday use.',
        'Designed for mobile devices.',
      ],
    },
    tech: ['React Native', 'Expo', 'TypeScript'],
    image: '/assets/images/project-liquida.jpg',
    imageAlt: {
      es: 'Interfaz financiera minimalista en un teléfono móvil con gráficos y tonos índigo.',
      en: 'Minimal financial interface on a mobile phone with charts and indigo tones.',
    },
    icon: 'account_balance_wallet',
  },
  {
    slug: 'koudt-web',
    kind: 'website',
    status: 'active',
    name: 'Koudt Web',
    description: {
      es: 'Koudt Web es el sitio oficial de la marca. Funciona como punto de contacto, portafolio de proyectos, página de soporte y espacio institucional para presentar las iniciativas digitales creadas bajo Koudt.',
      en: 'Koudt Web is the official site of the brand. It works as a contact point, project portfolio, support page, and institutional space to present the digital initiatives created under Koudt.',
    },
    features: {
      es: [
        'Presentación oficial de la marca.',
        'Listado de proyectos.',
        'Información de soporte.',
        'Páginas legales básicas.',
      ],
      en: [
        'Official brand presentation.',
        'Project listing.',
        'Support information.',
        'Basic legal pages.',
      ],
    },
    tech: ['Static website', 'Cloudflare Pages', 'Responsive design'],
    image: '/assets/images/project-koudt-web.jpg',
    imageAlt: {
      es: 'Panel web elegante mostrado en un monitor amplio con estructura modular.',
      en: 'Elegant web panel displayed on a wide monitor with a modular structure.',
    },
    icon: 'language',
    externalHref: '/',
  },
  {
    slug: 'hello-world',
    kind: 'creative-work',
    status: 'exploration',
    name: 'Hello World',
    description: {
      es: 'Hello World es un espacio para experimentar con ideas iniciales, prototipos, conceptos visuales y pruebas técnicas antes de convertirlas en productos más completos.',
      en: 'Hello World is a space to experiment with early ideas, prototypes, visual concepts, and technical tests before turning them into more complete products.',
    },
    features: {
      es: [
        'Prototipos rápidos.',
        'Exploración de ideas digitales.',
        'Pruebas de diseño y tecnología.',
        'Base para futuros productos.',
      ],
      en: [
        'Rapid prototypes.',
        'Exploration of digital ideas.',
        'Design and technology testing.',
        'Foundation for future products.',
      ],
    },
    tech: ['Design', 'Web', 'Experimental software'],
    image: '/assets/images/project-hello-world.jpg',
    imageAlt: {
      es: 'Concepto visual futurista con tipografía luminosa y wireframes flotantes.',
      en: 'Futuristic visual concept with luminous typography and floating wireframes.',
    },
    icon: 'science',
  },
];

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

export const getProjectPath = (locale: Locale, slug: string) => localizePath(locale, `/projects/${slug}/`);
