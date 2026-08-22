import type { Locale } from './i18n';
import { localizePath } from './i18n';

export type AppPlatformStatus = 'live' | 'coming-soon';

type LocalizedValue<T> = Record<Locale, T>;

export type AppProduct = {
  slug: string;
  name: string;
  tagline: LocalizedValue<string>;
  summary: LocalizedValue<string>;
  description: LocalizedValue<string>;
  features: LocalizedValue<string[]>;
  tech: string[];
  platforms: { ios: AppPlatformStatus; android: AppPlatformStatus };
  appStoreUrl: string;
  websiteUrl: string;
  privacyPath: string;
  termsPath: string;
  icon: string;
  screenshots: string[];
  accent: string;
};

export const apps: AppProduct[] = [
  {
    slug: 'aniping', name: 'Aniping',
    tagline: { es: 'No revises todos los días si ya salió tu anime.', en: 'Stop checking every day if your next episode is out.' },
    summary: { es: 'Te avisa apenas sale un episodio nuevo. Sin revisar, sin perderte nada.', en: 'Pings you the moment a new episode drops. No checking, nothing missed.' },
    description: { es: 'Se acabó perseguir capítulos en quince pestañas y grupos de WhatsApp. Aniping vigila cada serie que sigues y te avisa justo cuando sale el episodio nuevo, con tu calendario en tu propia zona horaria y recomendaciones que sí tienen que ver con lo que ya te gusta. Abre la app, ve lo que salió, listo.', en: "No more chasing episodes across fifteen tabs and group chats. Aniping watches every show you follow and pings you the moment a new episode drops, with your calendar converted to your own time zone and recommendations that actually match your taste. Open the app, see what's out, done." },
    features: { es: ['Nunca más te enteras tarde: alerta por episodio, con modo anti-spoiler para que nadie te arruine la sorpresa.', 'Tu calendario, a tu hora: convertido automáticamente a tu zona horaria, sin calcular diferencias.', 'Un resumen cada noche, a la hora que tú elijas, con lo que se estrenó hoy.', 'Recomendaciones que entienden tu gusto, no las de todo el mundo.', 'Entra con tu cuenta de Google, Apple o Discord en dos toques.'], en: ['Never find out late — per-episode alerts, with an anti-spoiler mode so nobody ruins it for you.', 'Your calendar, your time zone — converted automatically, no math required.', 'One nightly digest, at whatever hour you pick, with everything that dropped today.', "Recommendations that get your taste, not everyone else's.", 'Sign in with Google, Apple, or Discord in two taps.'] },
    tech: ['React Native', 'Expo', 'Laravel', 'PostgreSQL'], platforms: { ios: 'live', android: 'coming-soon' }, appStoreUrl: 'https://apps.apple.com/app/id6778734660', websiteUrl: 'https://aniping.koudt.dev', privacyPath: '/legal/aniping/privacy/', termsPath: '/legal/aniping/terms/', icon: '/assets/apps/aniping/icon.png', screenshots: ['/assets/apps/aniping/screenshot-1.png', '/assets/apps/aniping/screenshot-2.png', '/assets/apps/aniping/screenshot-3.png', '/assets/apps/aniping/screenshot-4.png'], accent: '#4F46E5',
  },
  {
    slug: 'saldados', name: 'Saldados',
    tagline: { es: 'Cuentas claras. Sin sermones.', en: 'Clear accounts. No lectures.' },
    summary: { es: 'Anota quién te debe y a quién le debes, con foto de respaldo.', en: 'Tracks who owes you and who you owe, with photo backup.' },
    description: { es: 'Ese "te presto y me pagas la próxima semana" que terminó siendo una nota perdida en el chat, ya no. Saldados anota quién te debe, a quién le debes, cuánto y desde cuándo, con foto del comprobante si quieres respaldo, y un aviso antes de que se venza. Sin sermones, sin cobranza, sin dar explicaciones: solo cuentas claras.', en: "That 'I'll lend it to you, pay me back next week' that turned into a lost note in a group chat — not anymore. Saldados tracks who owes you, who you owe, how much, and since when, with a photo of the receipt if you want backup, and a nudge before it's due. No lectures, no collections, no explaining yourself: just clear accounts." },
    features: { es: ['Registra un préstamo o un pago en menos de 10 segundos.', 'Guarda la foto del comprobante para que nunca sea tu palabra contra la suya.', 'Te avisa antes del vencimiento, no después.', 'Empieza sin cuenta: todo vive en tu teléfono hasta que tú decidas respaldarlo en la nube.', 'Sincroniza entre tus dispositivos cuando lo necesites.'], en: ['Log a loan or a payment in under 10 seconds.', "Save a photo of the receipt so it's never your word against theirs.", "Get a reminder before it's due, not after.", 'Start with no account — everything stays on your phone until you decide to back it up.', 'Sync across your devices whenever you need to.'] },
    tech: ['React Native', 'Expo', 'Laravel', 'PostgreSQL'], platforms: { ios: 'live', android: 'coming-soon' }, appStoreUrl: 'https://apps.apple.com/app/id6802083412', websiteUrl: 'https://saldados.koudt.dev', privacyPath: '/legal/saldados/privacy/', termsPath: '/legal/saldados/terms/', icon: '/assets/apps/saldados/icon.png', screenshots: ['/assets/apps/saldados/screenshot-1.png', '/assets/apps/saldados/screenshot-2.png', '/assets/apps/saldados/screenshot-3.png', '/assets/apps/saldados/screenshot-4.png'], accent: '#1B4332',
  },
];

export const getAppBySlug = (slug: string) => apps.find((app) => app.slug === slug);
export const getAppPath = (locale: Locale, slug: string) => localizePath(locale, `/apps/${slug}/`);
