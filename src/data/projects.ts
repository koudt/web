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
  summary: LocalizedValue<string>;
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
    summary: {
      es: 'Cobranza de campo sin cuaderno: registra pagos al toque, incluso sin internet.',
      en: 'Field collections without the notebook: log payments on the spot, even offline.',
    },
    description: {
      es: 'Se acabó el cuaderno de cobros y las cuentas por WhatsApp. Liquida le da a tu negocio una app para que tus cobradores registren pagos parciales al toque —con foto de respaldo y funciona sin internet— y un panel web donde ves saldos reales, comprobantes y el rendimiento de cada cobrador. Cobra sin enredarte.',
      en: "No more collections notebook, no more chasing payments over WhatsApp. Liquida gives your business a field app so your collectors log partial payments on the spot — with photo backup, even offline — plus a web dashboard where you see real balances, receipts, and how each collector is performing. Collect without the mess.",
    },
    features: {
      es: [
        'Registra un pago en el campo en segundos, incluso sin internet — se sincroniza solo cuando vuelve la señal.',
        'Cada pago queda con foto de respaldo, así nunca es tu palabra contra la del cliente.',
        'Comprobante al instante, listo para compartir por WhatsApp.',
        'Panel web con el saldo real de cada cliente y el rendimiento de cada cobrador.',
        'Pensado para negocios reales: botones grandes, sin curva de aprendizaje técnica.',
      ],
      en: [
        "Log a field payment in seconds, even offline — it syncs on its own once you're back online.",
        "Every payment gets a photo backup, so it's never your word against the customer's.",
        'Instant receipts, ready to share over WhatsApp.',
        "A web dashboard showing every customer's real balance and how each collector is doing.",
        'Built for real businesses: big buttons, no technical learning curve.',
      ],
    },
    tech: ['React Native', 'Expo', 'React', 'Laravel'],
    image: '/assets/images/project-liquida.jpg',
    imageAlt: {
      es: 'Panel de control con gráfico de barras mostrando saldos y movimientos en tonos azules.',
      en: 'Dashboard panel showing a bar chart of balances and activity in blue tones.',
    },
    icon: 'payments',
  },
  {
    slug: 'koudt-web',
    kind: 'website',
    status: 'active',
    name: 'Koudt Web',
    summary: {
      es: 'El sitio oficial de Koudt: proyectos, apps y contacto en un solo lugar.',
      en: "Koudt's official site: projects, apps, and contact in one place.",
    },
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
];

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

export const getProjectPath = (locale: Locale, slug: string) => localizePath(locale, `/projects/${slug}/`);
