export type LegalLocale = 'es' | 'en';

export type Bilingual = {
  es: string;
  en: string;
};

export type LegalBlock =
  | { type: 'p'; es: string; en: string }
  | { type: 'ul'; es: string[]; en: string[] };

export type LegalSection = {
  id: string;
  heading: Bilingual;
  blocks: LegalBlock[];
};

export const p = (es: string, en: string): LegalBlock => ({ type: 'p', es, en });
export const ul = (es: string[], en: string[]): LegalBlock => ({ type: 'ul', es, en });
