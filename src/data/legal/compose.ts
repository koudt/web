import type { LegalSection } from './types';
import { privacyCommon, termsCommon } from './common';
import { privacyWebsite, termsWebsite } from './website';
import { privacyAniping, termsAniping } from './aniping';
import { privacySaldados, termsSaldados } from './saldados';
import { privacyMonetization, termsMonetization } from './monetization';
import { privacyAI, termsAI } from './ai';

export type LegalTarget = 'master' | 'aniping' | 'saldados';

const toMap = (sections: LegalSection[]) => new Map(sections.map((section) => [section.id, section]));
const privacySections = toMap([...privacyCommon, ...privacyWebsite, ...privacyAniping, ...privacySaldados, ...privacyMonetization, ...privacyAI]);
const termsSections = toMap([...termsCommon, ...termsWebsite, ...termsAniping, ...termsSaldados, ...termsMonetization, ...termsAI]);

const privacyOrder: Record<LegalTarget, string[]> = {
  master: ['responsable', 'alcance', 'sitio-web-datos', 'sitio-web-uso', 'aniping-que-es', 'aniping-cuenta', 'aniping-biblioteca', 'aniping-notificaciones', 'aniping-recomendaciones', 'aniping-ia', 'aniping-diagnostico', 'aniping-terceros', 'aniping-contenido-adulto', 'aniping-retencion', 'saldados-que-es', 'saldados-modo-invitado', 'saldados-cuenta', 'saldados-datos-financieros', 'saldados-datos-terceros', 'saldados-uso-app', 'saldados-eventos-uso', 'saldados-diagnostico', 'saldados-ia', 'saldados-terceros', 'saldados-retencion-borrado', 'ia-general', 'terceros-comunes', 'transferencias-internacionales', 'conservacion-general', 'seguridad', 'monetizacion-datos', 'derechos-generales', 'marco-normativo', 'menores', 'cambios', 'contacto'],
  aniping: ['responsable', 'aniping-que-es', 'aniping-cuenta', 'aniping-biblioteca', 'aniping-notificaciones', 'aniping-recomendaciones', 'aniping-ia', 'aniping-diagnostico', 'aniping-terceros', 'aniping-contenido-adulto', 'aniping-retencion', 'ia-general', 'terceros-comunes', 'transferencias-internacionales', 'conservacion-general', 'seguridad', 'monetizacion-datos', 'derechos-generales', 'marco-normativo', 'menores', 'cambios', 'contacto'],
  saldados: ['responsable', 'saldados-que-es', 'saldados-modo-invitado', 'saldados-cuenta', 'saldados-datos-financieros', 'saldados-datos-terceros', 'saldados-uso-app', 'saldados-eventos-uso', 'saldados-diagnostico', 'saldados-ia', 'saldados-terceros', 'saldados-retencion-borrado', 'ia-general', 'terceros-comunes', 'transferencias-internacionales', 'conservacion-general', 'seguridad', 'monetizacion-datos', 'derechos-generales', 'marco-normativo', 'menores', 'cambios', 'contacto'],
};

const termsOrder: Record<LegalTarget, string[]> = {
  master: ['identificacion', 'uso-sitio', 'aniping-naturaleza', 'aniping-cuentas-terminos', 'aniping-metadatos-terceros', 'aniping-notificaciones-terminos', 'aniping-recomendaciones-terminos', 'aniping-licencia-contenido', 'saldados-naturaleza-terminos', 'saldados-exactitud', 'saldados-evidencia', 'saldados-modo-invitado-terminos', 'saldados-plan-gratis-terminos', 'saldados-licencia-terminos', 'ia-terminos', 'propiedad-intelectual', 'enlaces-externos', 'limitacion-responsabilidad', 'monetizacion-terminos', 'terminacion', 'ley-aplicable', 'cambios-terminos', 'contacto-terminos'],
  aniping: ['identificacion', 'aniping-naturaleza', 'aniping-cuentas-terminos', 'aniping-metadatos-terceros', 'aniping-notificaciones-terminos', 'aniping-recomendaciones-terminos', 'aniping-licencia-contenido', 'ia-terminos', 'propiedad-intelectual', 'enlaces-externos', 'limitacion-responsabilidad', 'monetizacion-terminos', 'terminacion', 'ley-aplicable', 'cambios-terminos', 'contacto-terminos'],
  saldados: ['identificacion', 'saldados-naturaleza-terminos', 'saldados-exactitud', 'saldados-evidencia', 'saldados-modo-invitado-terminos', 'saldados-plan-gratis-terminos', 'saldados-licencia-terminos', 'ia-terminos', 'propiedad-intelectual', 'enlaces-externos', 'limitacion-responsabilidad', 'monetizacion-terminos', 'terminacion', 'ley-aplicable', 'cambios-terminos', 'contacto-terminos'],
};

const compose = (sections: Map<string, LegalSection>, ids: string[], document: string) => ids.map((id) => {
  const section = sections.get(id);
  if (!section) throw new Error(`Missing ${document} legal section: ${id}`);
  return section;
});

export const composePrivacy = (target: LegalTarget): LegalSection[] => compose(privacySections, privacyOrder[target], 'privacy');
export const composeTerms = (target: LegalTarget): LegalSection[] => compose(termsSections, termsOrder[target], 'terms');
