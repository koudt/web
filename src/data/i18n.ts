export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export const localeMeta = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    label: 'ES',
    name: 'Español',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    label: 'EN',
    name: 'English',
  },
} as const;

export const isDefaultLocale = (locale: Locale) => locale === defaultLocale;

export const localizePath = (locale: Locale, path: string) => {
  if (locale === defaultLocale) {
    return path;
  }

  return path === '/' ? '/en/' : `/en${path}`;
};

export const buildAlternates = (path: string) => ({
  es: localizePath('es', path),
  en: localizePath('en', path),
});

export const getHeaderItems = (locale: Locale) => [
  { href: localizePath(locale, '/'), label: locale === 'es' ? 'Inicio' : 'Home' },
  { href: localizePath(locale, '/apps/'), label: 'Apps' },
  {
    href: localizePath(locale, '/projects/'),
    label: locale === 'es' ? 'Proyectos' : 'Projects',
  },
  {
    href: localizePath(locale, '/support/'),
    label: locale === 'es' ? 'Soporte' : 'Support',
  },
  {
    href: localizePath(locale, '/contact/'),
    label: locale === 'es' ? 'Contacto' : 'Contact',
  },
];

export const getFooterItems = (locale: Locale) => [
  ...getHeaderItems(locale),
  {
    href: localizePath(locale, '/privacy/'),
    label: locale === 'es' ? 'Privacidad' : 'Privacy',
  },
  {
    href: localizePath(locale, '/terms/'),
    label: locale === 'es' ? 'Términos' : 'Terms',
  },
];

export const ui = {
  es: {
    contact: 'Contactar',
    language: 'Idioma',
    projectRelated: 'Proyecto relacionado',
  },
  en: {
    contact: 'Contact',
    language: 'Language',
    projectRelated: 'Related project',
  },
} as const;
