import { p, ul, type LegalSection } from './types';

/** Secciones específicas del propio sitio koudt.dev (fuera de las apps). */

export const privacyWebsite: LegalSection[] = [
  {
    id: 'sitio-web-datos',
    heading: { es: 'Información que recopila koudt.dev', en: 'Information koudt.dev collects' },
    blocks: [
      p(
        'El sitio web koudt.dev, por sí solo, recopila únicamente los datos que introduces voluntariamente en el formulario de contacto: nombre, correo electrónico, el motivo que selecciones y el mensaje que escribas. Ese envío se procesa a través de Formspree, Inc. (Estados Unidos), un proveedor de gestión de formularios que actúa como encargado de tratamiento y nos reenvía el mensaje por correo electrónico. Formspree puede retener temporalmente una copia del envío conforme a su propia política de privacidad.',
        'The koudt.dev website, on its own, only collects the data you voluntarily enter into the contact form: name, email address, the reason you select, and the message you write. That submission is processed through Formspree, Inc. (United States), a form-handling provider that acts as a data processor and forwards the message to us by email. Formspree may temporarily retain a copy of the submission under its own privacy policy.'
      ),
      p(
        'A la fecha de esta política, koudt.dev no utiliza cookies propias ni de terceros, no tiene ningún servicio de analítica web instalado (no hay Google Analytics, Plausible ni herramienta equivalente) y no coloca ningún identificador de seguimiento en tu navegador. Si esto cambia en el futuro — por ejemplo, si añadimos analítica para entender qué páginas se visitan más —, actualizaremos esta sección y, cuando la normativa aplicable lo exija (usuarios de la Unión Europea), mostraremos un aviso de consentimiento de cookies antes de activar cualquier tecnología de seguimiento no esencial.',
        'As of the date of this policy, koudt.dev does not use first-party or third-party cookies, has no web analytics service installed (there is no Google Analytics, Plausible, or equivalent tool), and does not place any tracking identifier in your browser. If this changes in the future — for example, if we add analytics to understand which pages are visited most — we will update this section and, where applicable law requires it (users in the European Union), show a cookie-consent notice before activating any non-essential tracking technology.'
      ),
      p(
        'El servidor que aloja koudt.dev (Cloudflare) registra automáticamente datos técnicos estándar de cualquier solicitud web, como dirección IP, tipo de navegador y marca de tiempo, con fines de seguridad y estabilidad del servicio. Estos registros son gestionados por Cloudflare conforme a su propia política de privacidad y no los usamos para elaborar perfiles individuales de visitantes.',
        'The server hosting koudt.dev (Cloudflare) automatically logs standard technical data from any web request, such as IP address, browser type, and timestamp, for security and service-stability purposes. These logs are managed by Cloudflare under its own privacy policy and we do not use them to build individual visitor profiles.'
      ),
    ],
  },
  {
    id: 'sitio-web-uso',
    heading: { es: 'Uso de la información del formulario de contacto', en: 'Use of contact form information' },
    blocks: [
      ul(
        [
          'Responder a tu consulta, solicitud de soporte o propuesta de colaboración.',
          'Dar seguimiento razonable si la conversación lo requiere.',
        ],
        [
          'Respond to your inquiry, support request, or collaboration proposal.',
          'Provide reasonable follow-up if the conversation requires it.',
        ]
      ),
      p(
        'La base legal de este tratamiento es tu consentimiento explícito, otorgado mediante la casilla de aceptación del formulario, y en su caso la necesidad de responder a una solicitud precontractual (por ejemplo, si escribes para proponer un proyecto). No usamos los datos del formulario de contacto para enviarte comunicaciones de marketing salvo que lo autorices expresamente en el futuro mediante un mecanismo separado.',
        'The legal basis for this processing is your explicit consent, given through the form’s consent checkbox, and, where applicable, the need to respond to a pre-contractual request (for example, if you write to propose a project). We do not use contact-form data to send you marketing communications unless you expressly authorize it in the future through a separate mechanism.'
      ),
    ],
  },
];

export const termsWebsite: LegalSection[] = [
  {
    id: 'uso-sitio',
    heading: { es: 'Uso del sitio web', en: 'Use of the website' },
    blocks: [
      p(
        'koudt.dev es un sitio informativo sobre Koudt y sus productos. Puedes navegarlo libremente y usar el formulario de contacto para comunicarte con nosotros. Te comprometes a no usar el formulario de contacto para enviar contenido ilícito, spam, ni intentar comprometer la seguridad del sitio.',
        'koudt.dev is an informational site about Koudt and its products. You may browse it freely and use the contact form to reach us. You agree not to use the contact form to send unlawful content or spam, or to attempt to compromise the site’s security.'
      ),
      p(
        'La información sobre proyectos y aplicaciones publicada en koudt.dev tiene fines informativos y puede no reflejar en tiempo real el estado exacto de cada producto (por ejemplo, disponibilidad en una plataforma concreta o funciones en desarrollo). Antes de tomar una decisión basada en esta información, verifica el estado actual en la ficha oficial de la tienda correspondiente.',
        'Information about projects and apps published on koudt.dev is for informational purposes and may not reflect the exact real-time status of each product (for example, availability on a specific platform or features under development). Before making a decision based on this information, verify the current status on the relevant official store listing.'
      ),
    ],
  },
];
