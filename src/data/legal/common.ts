import { p, ul, type LegalSection } from './types';

/**
 * Secciones comunes a todos los documentos legales de Koudt (sitio web, Aniping
 * y Saldados). El contenido específico de cada producto vive en su propio
 * módulo (website.ts, aniping.ts, saldados.ts); monetización e IA viven en
 * monetization.ts y ai.ts porque se repiten igual en los tres.
 *
 * Ver LEGAL-HANDOFF.md en la raíz del repo para el resumen de decisiones
 * y los puntos que aún requieren revisión legal (representante en la UE,
 * Libro de Reclamaciones en Perú).
 */

export const privacyCommon: LegalSection[] = [
  {
    id: 'responsable',
    heading: { es: 'Responsable del tratamiento', en: 'Data controller' },
    blocks: [
      p(
        'Koudt es una marca personal operada por su titular como persona natural, con domicilio en Perú. Koudt no es, a la fecha de esta política, una persona jurídica registrada. El titular es el responsable del tratamiento de los datos personales descritos en este documento, con arreglo a la Ley N.º 29733, Ley de Protección de Datos Personales del Perú, y a las normas adicionales que se detallan en la sección "Marco normativo aplicable por región".',
        'Koudt is a personal brand operated by its owner as a natural person, domiciled in Peru. As of the date of this policy, Koudt is not a registered legal entity. The owner is the controller of the personal data described in this document, in accordance with Law No. 29733, Peru’s Personal Data Protection Law, and the additional rules detailed in the "Regulatory framework applicable by region" section.'
      ),
      p(
        'Identificación del titular: Jair Edson Revilla Arroyo, DNI 47681389. Domicilio: Av. Mello Franco 630, Departamento 1608, Jesús María, Lima, Perú. Para efectos de esta política, cualquier referencia a "Koudt", "nosotros" o "el responsable" se refiere a este titular.',
        'Identification of the owner: Jair Edson Revilla Arroyo, National ID (DNI) 47681389. Address: Av. Mello Franco 630, Apartment 1608, Jesús María, Lima, Peru. For purposes of this policy, any reference to "Koudt", "we", or "the controller" refers to this owner.'
      ),
      p(
        'Canal de contacto para todo lo relacionado con esta política: hello.world@koudt.dev. Para consultas específicas de cada aplicación existen además los canales indicados en el anexo correspondiente.',
        'Contact channel for anything related to this policy: hello.world@koudt.dev. For app-specific inquiries, additional channels are listed in the corresponding annex.'
      ),
    ],
  },
  {
    id: 'alcance',
    heading: { es: 'Alcance de esta política', en: 'Scope of this policy' },
    blocks: [
      p(
        'Esta política de privacidad es el documento maestro de Koudt y cubre el tratamiento de datos personales en tres superficies: el sitio web koudt.dev, la aplicación Aniping y la aplicación Saldados. Cada aplicación tiene además su propia página dedicada (koudt.dev/legal/aniping/privacy/ y koudt.dev/legal/saldados/privacy/) con el mismo contenido que le aplica, pensada para enlazarse desde las fichas de App Store y Google Play de cada producto.',
        'This privacy policy is Koudt’s master document and covers the processing of personal data across three surfaces: the koudt.dev website, the Aniping app, and the Saldados app. Each app also has its own dedicated page (koudt.dev/legal/aniping/privacy/ and koudt.dev/legal/saldados/privacy/) with the content that applies to it, meant to be linked from each product’s App Store and Google Play listing.'
      ),
      p(
        'Las secciones de este documento están organizadas así: primero lo que aplica a todo (este bloque), luego un anexo por producto con lo que ese producto en particular recopila y hace, y al final los bloques comunes de inteligencia artificial, monetización, derechos, marco normativo, menores de edad, cambios y contacto. Si usas solo una de las aplicaciones, puedes ir directamente a su anexo — no necesitas leer los anexos de los otros productos para entender qué se hace con tus datos.',
        'This document’s sections are organized as follows: first, what applies to everything (this block), then a per-product annex covering what that specific product collects and does, and at the end the shared blocks on artificial intelligence, monetization, rights, regulatory framework, minors, changes, and contact. If you only use one of the apps, you can go straight to its annex — you don’t need to read the other products’ annexes to understand what is done with your data.'
      ),
    ],
  },
  {
    id: 'terceros-comunes',
    heading: { es: 'Proveedores y encargados de tratamiento comunes', en: 'Common providers and data processors' },
    blocks: [
      p(
        'Además de los proveedores específicos de cada aplicación (detallados en su anexo), Koudt utiliza los siguientes proveedores comunes, que actúan como encargados de tratamiento bajo instrucciones de Koudt:',
        'In addition to the app-specific providers detailed in their own annex, Koudt uses the following common providers, which act as data processors under Koudt’s instructions:'
      ),
      ul(
        [
          'Cloudflare, Inc. (Estados Unidos) — hospedaje del sitio web (Cloudflare Pages), red de distribución de contenido y, en el caso de Saldados, almacenamiento de archivos (Cloudflare R2).',
          'Brevo (Sendinblue SAS, Francia) — envío de correos transaccionales: verificación de cuenta, recuperación de contraseña y notificaciones del sistema. No se usa para marketing salvo que en el futuro te suscribas expresamente a una lista de novedades.',
          'Apple Inc. y Google LLC — como plataformas de distribución de las aplicaciones (App Store, Google Play) y, cuando existan suscripciones de pago, como comercio de registro (merchant of record) de esos cobros.',
        ],
        [
          'Cloudflare, Inc. (United States) — website hosting (Cloudflare Pages), content delivery network and, for Saldados, file storage (Cloudflare R2).',
          'Brevo (Sendinblue SAS, France) — transactional email delivery: account verification, password recovery, and system notifications. It is not used for marketing unless you expressly subscribe to an updates list in the future.',
          'Apple Inc. and Google LLC — as application distribution platforms (App Store, Google Play) and, where paid subscriptions exist, as merchant of record for those charges.',
        ]
      ),
      p(
        'El servidor donde se ejecutan los backends de Aniping y Saldados está alojado en un proveedor de infraestructura ubicado en Estados Unidos. Esto implica una transferencia internacional de datos fuera de Perú y, para usuarios de la Unión Europea, fuera del Espacio Económico Europeo — ver la sección "Transferencias internacionales de datos".',
        'The server running Aniping’s and Saldados’ backends is hosted with an infrastructure provider located in the United States. This involves an international transfer of data outside Peru and, for users in the European Union, outside the European Economic Area — see the "International data transfers" section.'
      ),
    ],
  },
  {
    id: 'transferencias-internacionales',
    heading: { es: 'Transferencias internacionales de datos', en: 'International data transfers' },
    blocks: [
      p(
        'Los datos que recopilan Aniping y Saldados se almacenan y procesan en servidores ubicados en Estados Unidos. El sitio web koudt.dev se sirve a través de la red global de Cloudflare, que puede procesar tráfico desde centros de datos en distintos países según la ubicación del usuario, sin que esto implique almacenamiento persistente fuera de lo descrito en esta política.',
        'The data collected by Aniping and Saldados is stored and processed on servers located in the United States. The koudt.dev website is served through Cloudflare’s global network, which may process traffic from data centers in different countries depending on the user’s location, without this implying persistent storage beyond what is described in this policy.'
      ),
      p(
        'Para usuarios en Perú, esto constituye un flujo transfronterizo de datos personales conforme a la Ley N.º 29733 y su reglamento. Koudt adopta como garantía la selección de proveedores con políticas de seguridad documentadas públicamente y, cuando el proveedor lo ofrece, certificaciones o marcos de cumplimiento reconocidos (por ejemplo, adhesión de terceros al EU-US Data Privacy Framework, cuando aplique al proveedor concreto).',
        'For users in Peru, this constitutes a cross-border flow of personal data under Law No. 29733 and its regulations. Koudt adopts as a safeguard the selection of providers with publicly documented security policies and, where the provider offers them, recognized certifications or compliance frameworks (for example, third-party adherence to the EU-US Data Privacy Framework, where applicable to the specific provider).'
      ),
      p(
        'Para usuarios de la Unión Europea y el Reino Unido, esta transferencia se ampara en cláusulas contractuales tipo (Standard Contractual Clauses) suscritas con los proveedores que las ofrecen, o en el marco de adhesión del proveedor al EU-US Data Privacy Framework cuando corresponda. Puedes solicitar más información sobre las garantías aplicables a un proveedor concreto escribiendo a hello.world@koudt.dev.',
        'For users in the European Union and the United Kingdom, this transfer is safeguarded through Standard Contractual Clauses entered into with providers that offer them, or through the provider’s adherence to the EU-US Data Privacy Framework where applicable. You can request more information about the safeguards applicable to a specific provider by writing to hello.world@koudt.dev.'
      ),
    ],
  },
  {
    id: 'conservacion-general',
    heading: { es: 'Conservación de datos', en: 'Data retention' },
    blocks: [
      p(
        'Como regla general, conservamos los datos personales mientras mantengas una cuenta activa en la aplicación correspondiente, y durante el plazo adicional necesario para cumplir obligaciones legales, resolver disputas o hacer valer nuestros acuerdos. Cada anexo de producto detalla plazos específicos cuando existen (por ejemplo, el plazo de restauración tras solicitar el borrado de una cuenta).',
        'As a general rule, we retain personal data for as long as you maintain an active account on the relevant app, plus any additional period necessary to comply with legal obligations, resolve disputes, or enforce our agreements. Each product annex details specific timeframes where they exist (for example, the restoration period after requesting account deletion).'
      ),
      p(
        'Los registros de diagnóstico y monitoreo de errores (ver cada anexo) se conservan por el plazo por defecto del proveedor correspondiente, típicamente entre 30 y 90 días, salvo que sea necesario conservarlos más tiempo para investigar un incidente de seguridad concreto.',
        'Diagnostic and error-monitoring logs (see each annex) are retained for the relevant provider’s default period, typically between 30 and 90 days, unless it is necessary to keep them longer to investigate a specific security incident.'
      ),
    ],
  },
  {
    id: 'seguridad',
    heading: { es: 'Seguridad', en: 'Security' },
    blocks: [
      p(
        'Aplicamos medidas técnicas y organizativas razonables para proteger los datos personales: cifrado en tránsito (HTTPS/TLS) en todas las comunicaciones entre las aplicaciones, el sitio web y nuestros servidores; contraseñas almacenadas mediante funciones de hash (bcrypt) y nunca en texto plano; tokens de sesión y de recuperación de contraseña con expiración; y almacenamiento de credenciales sensibles en el dispositivo mediante los mecanismos seguros del sistema operativo (Keychain en iOS, Keystore en Android) en lugar de almacenamiento simple.',
        'We apply reasonable technical and organizational measures to protect personal data: encryption in transit (HTTPS/TLS) across all communications between the apps, the website, and our servers; passwords stored using hash functions (bcrypt) and never in plain text; session and password-recovery tokens with expiration; and storage of sensitive credentials on the device through the operating system’s secure mechanisms (Keychain on iOS, Keystore on Android) rather than plain storage.'
      ),
      p(
        'Ningún sistema es completamente seguro. Si tienes motivos para creer que tu interacción con nuestros servicios ya no es segura, o detectas una vulnerabilidad, escríbenos de inmediato a hello.world@koudt.dev.',
        'No system is completely secure. If you have reason to believe your interaction with our services is no longer secure, or you discover a vulnerability, contact us immediately at hello.world@koudt.dev.'
      ),
    ],
  },
  {
    id: 'derechos-generales',
    heading: { es: 'Derechos de los usuarios', en: 'User rights' },
    blocks: [
      p(
        'Independientemente de tu país de residencia, puedes ejercer los siguientes derechos sobre tus datos personales escribiendo a hello.world@koudt.dev (o al correo específico indicado en el anexo de la aplicación que uses). Responderemos en un plazo máximo de 30 días naturales, o antes si la normativa aplicable exige un plazo menor.',
        'Regardless of your country of residence, you can exercise the following rights over your personal data by writing to hello.world@koudt.dev (or the app-specific email listed in the annex of the app you use). We will respond within a maximum of 30 calendar days, or sooner if applicable law requires a shorter period.'
      ),
      ul(
        [
          'Acceso: saber qué datos personales tuyos tratamos.',
          'Rectificación: corregir datos inexactos o incompletos.',
          'Supresión (derecho al olvido): solicitar el borrado de tus datos, sujeto a las excepciones legales aplicables (por ejemplo, obligaciones contables o de conservación de registros).',
          'Oposición: oponerte a un tratamiento concreto cuando se base en nuestro interés legítimo.',
          'Portabilidad: recibir tus datos en un formato estructurado y de uso común, cuando la normativa aplicable reconozca este derecho.',
          'Limitación del tratamiento: solicitar que restrinjamos temporalmente el uso de tus datos mientras se resuelve una solicitud.',
          'Retirar el consentimiento en cualquier momento, cuando el tratamiento se base en consentimiento, sin que ello afecte la licitud del tratamiento previo.',
        ],
        [
          'Access: know what personal data of yours we process.',
          'Rectification: correct inaccurate or incomplete data.',
          'Erasure (right to be forgotten): request deletion of your data, subject to applicable legal exceptions (for example, accounting or record-retention obligations).',
          'Objection: object to specific processing where it is based on our legitimate interest.',
          'Portability: receive your data in a structured, commonly used format where applicable law recognizes this right.',
          'Restriction of processing: request that we temporarily limit use of your data while a request is resolved.',
          'Withdraw consent at any time where processing is based on consent, without affecting the lawfulness of prior processing.',
        ]
      ),
      p(
        'Cuando la aplicación ofrezca borrado de cuenta directamente desde su interfaz (ver el anexo correspondiente), ese es el camino más rápido para ejercer tu derecho de supresión. Si tu solicitud se refiere a una app store (por ejemplo, tu método de pago), es posible que también debas contactar a Apple o Google directamente, ya que Koudt no tiene acceso a esos datos.',
        'When an app offers account deletion directly from its interface (see the corresponding annex), that is the fastest way to exercise your right to erasure. If your request relates to an app store (for example, your payment method), you may also need to contact Apple or Google directly, since Koudt does not have access to that data.'
      ),
    ],
  },
  {
    id: 'marco-normativo',
    heading: { es: 'Marco normativo aplicable por región', en: 'Regulatory framework applicable by region' },
    blocks: [
      p(
        'Koudt aplica un único conjunto de prácticas de privacidad a todos los usuarios, pero algunas obligaciones legales varían según tu país de residencia. Esta sección resume el marco aplicable en cada caso. Cuando dos marcos entran en conflicto directo, se explica cuál prevalece y por qué en la sección correspondiente (ver también "Publicidad, suscripciones y cobros" para el conflicto entre el derecho de desistimiento europeo y las políticas de reembolso de las tiendas de aplicaciones).',
        'Koudt applies a single set of privacy practices to all users, but some legal obligations vary depending on your country of residence. This section summarizes the applicable framework in each case. When two frameworks directly conflict, the relevant section explains which one prevails and why (see also "Advertising, subscriptions, and billing" for the conflict between the European withdrawal right and app store refund policies).'
      ),
      p('Perú — marco principal.', 'Peru — primary framework.'),
      p(
        'Como responsable domiciliado en Perú, Koudt se rige principalmente por la Ley N.º 29733, Ley de Protección de Datos Personales, y su Reglamento (Decreto Supremo N.º 003-2013-JUS), bajo la supervisión de la Autoridad Nacional de Protección de Datos Personales (ANPD), adscrita al Ministerio de Justicia y Derechos Humanos. Esta ley reconoce los derechos de acceso, rectificación, cancelación (equivalente a supresión) y oposición — conocidos como derechos ARCO —, que se ejercen por los mismos canales descritos en la sección "Derechos de los usuarios".',
        'As a controller domiciled in Peru, Koudt is primarily governed by Law No. 29733, the Personal Data Protection Law, and its Regulations (Supreme Decree No. 003-2013-JUS), under the oversight of the National Authority for the Protection of Personal Data (ANPD), part of the Ministry of Justice and Human Rights. This law recognizes the rights of access, rectification, cancellation (equivalent to erasure), and objection — known as ARCO rights —, exercised through the same channels described in the "User rights" section.'
      ),
      p('Unión Europea y Reino Unido — RGPD / UK GDPR.', 'European Union and United Kingdom — GDPR / UK GDPR.'),
      p(
        'Si resides en la Unión Europea o el Reino Unido, tu tratamiento de datos también se rige por el Reglamento General de Protección de Datos (RGPD/GDPR) y, en su caso, el UK GDPR. La base legal de cada tratamiento se indica en el anexo del producto correspondiente; normalmente es la ejecución de un contrato (prestarte el servicio que solicitaste), el consentimiento (por ejemplo, para el checkbox del formulario de contacto o para funciones opcionales de IA) o el interés legítimo (por ejemplo, prevención de fraude y seguridad). No existe actualmente un representante designado en la Unión Europea conforme al artículo 27 del RGPD; estamos evaluando si el volumen de usuarios europeos hace necesario designar uno. Tienes derecho a presentar una reclamación ante la autoridad de control de tu país de residencia.',
        'If you reside in the European Union or the United Kingdom, your data processing is also governed by the General Data Protection Regulation (GDPR) and, where applicable, the UK GDPR. The legal basis for each processing activity is indicated in the corresponding product annex; it is typically contract performance (providing the service you requested), consent (for example, for the contact form’s checkbox or for optional AI features), or legitimate interest (for example, fraud prevention and security). There is currently no representative designated in the European Union under Article 27 of the GDPR; we are assessing whether the volume of European users makes designating one necessary. You have the right to lodge a complaint with the supervisory authority of your country of residence.'
      ),
      p('Estados Unidos — CCPA/CPRA (California).', 'United States — CCPA/CPRA (California).'),
      p(
        'Si resides en California, la California Consumer Privacy Act, modificada por la California Privacy Rights Act (CCPA/CPRA), te reconoce el derecho a saber qué categorías de información personal recopilamos, a solicitar su supresión, a corregirla y a que no se te discrimine por ejercer estos derechos. Koudt no vende ni comparte datos personales con fines de publicidad dirigida a cambio de contraprestación, por lo que no aplica un mecanismo de "no vender mis datos" — no hay nada que excluir porque no se realiza esa práctica.',
        'If you reside in California, the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), grants you the right to know what categories of personal information we collect, to request its deletion, to correct it, and not to be discriminated against for exercising these rights. Koudt does not sell or share personal data for targeted-advertising consideration, so a "do not sell my data" mechanism does not apply — there is nothing to opt out of because that practice is not carried out.'
      ),
      p('Brasil — LGPD.', 'Brazil — LGPD.'),
      p(
        'Si resides en Brasil, la Lei Geral de Proteção de Dados (LGPD) reconoce derechos equivalentes a los descritos en "Derechos de los usuarios", y puedes además presentar una reclamación ante la Autoridade Nacional de Proteção de Dados (ANPD de Brasil).',
        'If you reside in Brazil, the Lei Geral de Proteção de Dados (LGPD) grants rights equivalent to those described in "User rights", and you may also file a complaint with Brazil’s National Data Protection Authority (ANPD).'
      ),
      p('México — LFPDPPP.', 'Mexico — LFPDPPP.'),
      p(
        'Si resides en México, este documento cumple la función de aviso de privacidad conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). Puedes ejercer tus derechos ARCO ante el INAI (Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales) si consideras que no atendimos tu solicitud adecuadamente.',
        'If you reside in Mexico, this document serves as the privacy notice required under the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP). You may exercise your ARCO rights before INAI (National Institute for Transparency, Access to Information and Personal Data Protection) if you believe we did not properly address your request.'
      ),
      p('Colombia — Ley 1581 de 2012.', 'Colombia — Law 1581 of 2012.'),
      p(
        'Si resides en Colombia, aplica la Ley 1581 de 2012 y sus decretos reglamentarios, con supervisión de la Superintendencia de Industria y Comercio (SIC). Reconocemos tu derecho a conocer, actualizar, rectificar y suprimir tus datos, y a revocar el consentimiento otorgado.',
        'If you reside in Colombia, Law 1581 of 2012 and its implementing decrees apply, under the oversight of the Superintendence of Industry and Commerce (SIC). We recognize your right to know, update, rectify, and delete your data, and to revoke consent given.'
      ),
      p(
        'Regla de resolución de conflictos: cuando una obligación de un marco normativo es más exigente que otra para un mismo tratamiento (por ejemplo, exigir consentimiento previo frente a permitir un modelo de exclusión posterior), Koudt aplica la regla más protectora para el usuario dentro de su propia región, en vez de imponer la más estricta a todos los usuarios del mundo. Esto significa, por ejemplo, que el modelo de consentimiento previo para publicidad se aplica a usuarios de la Unión Europea, mientras que a usuarios de Estados Unidos se les ofrece un mecanismo de exclusión (opt-out), conforme a lo que exige cada marco en su propio territorio — ver el detalle en "Publicidad, suscripciones y cobros".',
        'Conflict-resolution rule: when one regulatory framework’s obligation is stricter than another’s for the same processing activity (for example, requiring prior consent versus allowing a later opt-out model), Koudt applies the rule that is more protective of the user within their own region, rather than imposing the strictest rule on all users worldwide. This means, for example, that the prior-consent model for advertising applies to users in the European Union, while users in the United States are offered an opt-out mechanism, in line with what each framework requires in its own territory — see the details in "Advertising, subscriptions, and billing".'
      ),
    ],
  },
  {
    id: 'menores',
    heading: { es: 'Menores de edad', en: 'Minors' },
    blocks: [
      p(
        'Ninguno de los productos de Koudt está dirigido a menores de 13 años, y no recopilamos intencionalmente datos personales de menores de esa edad. Si tienes entre 13 y la mayoría de edad legal en tu país de residencia, debes contar con la autorización de tu madre, padre o tutor legal para usar Aniping o Saldados y crear una cuenta.',
        'None of Koudt’s products are directed at children under 13, and we do not knowingly collect personal data from children under that age. If you are between 13 and the age of legal majority in your country of residence, you must have authorization from your parent or legal guardian to use Aniping or Saldados and create an account.'
      ),
      p(
        'Si eres madre, padre o tutor legal y tienes motivos para creer que un menor a tu cargo nos ha proporcionado datos personales sin tu autorización, escríbenos a hello.world@koudt.dev y eliminaremos esa información en un plazo razonable.',
        'If you are a parent or legal guardian and have reason to believe a minor in your care has provided us with personal data without your authorization, write to us at hello.world@koudt.dev and we will remove that information within a reasonable timeframe.'
      ),
    ],
  },
  {
    id: 'cambios',
    heading: { es: 'Cambios en esta política', en: 'Changes to this policy' },
    blocks: [
      p(
        'Podemos actualizar esta política para reflejar cambios en nuestras prácticas, en los productos o en la normativa aplicable. Si el cambio es sustancial (por ejemplo, un nuevo tipo de dato recopilado, un nuevo proveedor que trate datos sensibles, o la activación de una función de inteligencia artificial que hoy está descrita como inactiva), te lo notificaremos dentro de la aplicación o por correo electrónico antes de que entre en vigor, además de actualizar la fecha al inicio de este documento.',
        'We may update this policy to reflect changes in our practices, our products, or applicable regulations. If the change is material (for example, a new type of data collected, a new provider processing sensitive data, or the activation of an artificial intelligence feature currently described as inactive), we will notify you within the app or by email before it takes effect, in addition to updating the date at the top of this document.'
      ),
    ],
  },
  {
    id: 'contacto',
    heading: { es: 'Contacto', en: 'Contact' },
    blocks: [
      p(
        'Para cualquier consulta sobre esta política o para ejercer tus derechos, escríbenos a hello.world@koudt.dev. Para consultas específicas de Aniping, puedes escribir además a aniping@koudt.dev.',
        'For any question about this policy or to exercise your rights, write to us at hello.world@koudt.dev. For Aniping-specific inquiries, you can also write to aniping@koudt.dev.'
      ),
    ],
  },
];

export const termsCommon: LegalSection[] = [
  {
    id: 'identificacion',
    heading: { es: 'Identificación y aceptación', en: 'Identification and acceptance' },
    blocks: [
      p(
        'Koudt es una marca personal operada por su titular como persona natural domiciliada en Perú: Jair Edson Revilla Arroyo, DNI 47681389, con domicilio en Av. Mello Franco 630, Departamento 1608, Jesús María, Lima, Perú. Estos Términos y Condiciones regulan el uso del sitio web koudt.dev y de las aplicaciones Aniping y Saldados (en conjunto, "los Servicios"). Cada aplicación tiene además su propia página dedicada de términos (koudt.dev/legal/aniping/terms/ y koudt.dev/legal/saldados/terms/) con el contenido que le aplica específicamente.',
        'Koudt is a personal brand operated by its owner as a natural person domiciled in Peru: Jair Edson Revilla Arroyo, National ID (DNI) 47681389, domiciled at Av. Mello Franco 630, Apartment 1608, Jesús María, Lima, Peru. These Terms and Conditions govern the use of the koudt.dev website and the Aniping and Saldados apps (together, "the Services"). Each app also has its own dedicated terms page (koudt.dev/legal/aniping/terms/ and koudt.dev/legal/saldados/terms/) with the content that specifically applies to it.'
      ),
      p(
        'Al usar cualquiera de los Servicios, aceptas estos términos en su totalidad. Si no estás de acuerdo, no debes usar el Servicio correspondiente. Si accedes a los Servicios en representación de un menor autorizado conforme a la sección "Menores de edad" de la Política de Privacidad, confirmas que cuentas con la autorización necesaria.',
        'By using any of the Services, you accept these terms in full. If you do not agree, you must not use the relevant Service. If you access the Services on behalf of a minor authorized under the "Minors" section of the Privacy Policy, you confirm that you have the necessary authorization.'
      ),
      p(
        'Cuando descargas Aniping o Saldados desde App Store o Google Play, también aceptas los términos de uso estándar de esa tienda (Apple Media Services Terms and Conditions o Google Play Terms of Service, según corresponda), que se aplican adicionalmente a estos.',
        'When you download Aniping or Saldados from the App Store or Google Play, you also accept that store’s standard terms of use (the Apple Media Services Terms and Conditions or Google Play Terms of Service, as applicable), which apply in addition to these.'
      ),
    ],
  },
  {
    id: 'propiedad-intelectual',
    heading: { es: 'Propiedad intelectual', en: 'Intellectual property' },
    blocks: [
      p(
        'El nombre "Koudt", los nombres "Aniping" y "Saldados", sus logotipos, interfaces, textos, ilustraciones y el código fuente de los Servicios son propiedad del titular o se usan bajo licencia, y están protegidos por las leyes de propiedad intelectual aplicables. No se concede ninguna licencia sobre estos elementos salvo el derecho limitado, no exclusivo e intransferible de usar los Servicios conforme a estos términos.',
        'The name "Koudt", the names "Aniping" and "Saldados", their logos, interfaces, text, illustrations, and the Services’ source code are the property of the owner or are used under license, and are protected by applicable intellectual property laws. No license is granted over these elements except the limited, non-exclusive, non-transferable right to use the Services in accordance with these terms.'
      ),
      p(
        'El contenido de catálogo mostrado por Aniping (títulos, sinopsis, imágenes de portada, calendarios de emisión) proviene de fuentes de terceros de metadatos públicos sobre anime (ver el anexo de Aniping) y es propiedad de sus respectivos titulares de derechos; Koudt no reclama titularidad sobre ese contenido y lo muestra únicamente con fines informativos.',
        'The catalog content shown by Aniping (titles, synopses, cover images, airing calendars) comes from third-party sources of public anime metadata (see the Aniping annex) and is the property of its respective rights holders; Koudt does not claim ownership of that content and displays it solely for informational purposes.'
      ),
    ],
  },
  {
    id: 'enlaces-externos',
    heading: { es: 'Enlaces y servicios externos', en: 'External links and services' },
    blocks: [
      p(
        'Los Servicios pueden incluir enlaces o integraciones con sitios y servicios de terceros (por ejemplo, inicio de sesión con Google, Apple o Discord, o enlaces a las fichas de las tiendas de aplicaciones). No somos responsables del contenido, las políticas de privacidad ni las prácticas de esos terceros. El uso de esos servicios se rige por sus propios términos.',
        'The Services may include links or integrations with third-party sites and services (for example, signing in with Google, Apple, or Discord, or links to app store listings). We are not responsible for the content, privacy policies, or practices of those third parties. Use of those services is governed by their own terms.'
      ),
    ],
  },
  {
    id: 'limitacion-responsabilidad',
    heading: { es: 'Limitación de responsabilidad', en: 'Limitation of liability' },
    blocks: [
      p(
        'Los Servicios se ofrecen "tal cual" y "según disponibilidad", sin garantías de ningún tipo, expresas o implícitas, incluidas garantías de comerciabilidad, idoneidad para un propósito particular o no infracción, salvo las que no puedan excluirse conforme a la ley aplicable (por ejemplo, las garantías legales del consumidor en la Unión Europea o en Perú, que no se ven afectadas por esta cláusula).',
        'The Services are provided "as is" and "as available", without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement, except those that cannot be excluded under applicable law (for example, statutory consumer guarantees in the European Union or in Peru, which are not affected by this clause).'
      ),
      p(
        'En la máxima medida permitida por la ley aplicable, Koudt no será responsable por daños indirectos, incidentales, especiales o consecuentes derivados del uso o la imposibilidad de uso de los Servicios, incluida la pérdida de datos, de préstamos registrados o de acceso a notificaciones. Nada en esta cláusula limita la responsabilidad por dolo, negligencia grave, o por daños que no puedan excluirse conforme a la ley aplicable en tu jurisdicción.',
        'To the maximum extent permitted by applicable law, Koudt will not be liable for indirect, incidental, special, or consequential damages arising from use or inability to use the Services, including loss of data, recorded loans, or access to notifications. Nothing in this clause limits liability for willful misconduct, gross negligence, or damages that cannot be excluded under the applicable law in your jurisdiction.'
      ),
      p(
        'Los Servicios pueden no estar disponibles en todo momento por mantenimiento, actualizaciones, fallos del proveedor de infraestructura o causas fuera de nuestro control razonable. No garantizamos disponibilidad ininterrumpida.',
        'The Services may not be available at all times due to maintenance, updates, infrastructure provider failures, or causes beyond our reasonable control. We do not guarantee uninterrupted availability.'
      ),
    ],
  },
  {
    id: 'terminacion',
    heading: { es: 'Suspensión y terminación', en: 'Suspension and termination' },
    blocks: [
      p(
        'Podemos suspender o cancelar tu acceso a un Servicio si incumples estos términos, si detectamos uso fraudulento o abusivo, o si la ley nos lo exige. Puedes dejar de usar cualquiera de los Servicios y solicitar el borrado de tu cuenta en cualquier momento, conforme a lo descrito en el anexo del producto correspondiente.',
        'We may suspend or cancel your access to a Service if you breach these terms, if we detect fraudulent or abusive use, or if required by law. You may stop using any of the Services and request deletion of your account at any time, as described in the relevant product’s annex.'
      ),
    ],
  },
  {
    id: 'ley-aplicable',
    heading: { es: 'Ley aplicable y jurisdicción', en: 'Governing law and jurisdiction' },
    blocks: [
      p(
        'Estos términos se rigen por las leyes de la República del Perú, sin perjuicio de las normas de protección al consumidor de tu país de residencia que puedan resultar de aplicación obligatoria e irrenunciable (por ejemplo, la normativa de protección al consumidor de la Unión Europea o de tu país en Latinoamérica).',
        'These terms are governed by the laws of the Republic of Peru, without prejudice to consumer-protection rules of your country of residence that may be mandatorily and non-waivably applicable (for example, consumer-protection regulations in the European Union or your country in Latin America).'
      ),
      p(
        'Antes de iniciar cualquier acción legal, ambas partes se comprometen a intentar de buena fe resolver la disputa de forma directa escribiendo a hello.world@koudt.dev. Si la disputa no se resuelve en un plazo razonable, las partes se someten a los juzgados y tribunales competentes de Perú, salvo que la normativa de protección al consumidor de tu país de residencia te otorgue el derecho a acudir a tus propios tribunales locales, derecho que estos términos no pretenden limitar.',
        'Before initiating any legal action, both parties agree to make a good-faith effort to resolve the dispute directly by writing to hello.world@koudt.dev. If the dispute is not resolved within a reasonable time, the parties submit to the competent courts of Peru, unless the consumer-protection regulations of your country of residence grant you the right to bring the matter before your own local courts, a right these terms do not intend to limit.'
      ),
      p(
        'Para consumidores en Perú: conforme al Código de Protección y Defensa del Consumidor (Ley N.º 29571), estamos trabajando en habilitar un Libro de Reclamaciones a disposición de los consumidores peruanos antes de ofrecer cobros en el país.',
        'For consumers in Peru: under the Consumer Protection and Defense Code (Law No. 29571), we are working on making a Complaints Book (Libro de Reclamaciones) available to Peruvian consumers before offering paid billing in the country.'
      ),
    ],
  },
  {
    id: 'cambios-terminos',
    heading: { es: 'Cambios en estos términos', en: 'Changes to these terms' },
    blocks: [
      p(
        'Podemos actualizar estos términos para reflejar cambios en los Servicios o en la normativa aplicable. Si el cambio es sustancial, te lo notificaremos dentro de la aplicación o por correo electrónico antes de que entre en vigor. El uso continuado de un Servicio después de la fecha de vigencia de un cambio constituye tu aceptación de los términos actualizados.',
        'We may update these terms to reflect changes in the Services or in applicable regulations. If the change is material, we will notify you within the app or by email before it takes effect. Continued use of a Service after the effective date of a change constitutes your acceptance of the updated terms.'
      ),
    ],
  },
  {
    id: 'contacto-terminos',
    heading: { es: 'Contacto', en: 'Contact' },
    blocks: [
      p(
        'Para cualquier consulta sobre estos términos, escríbenos a hello.world@koudt.dev. Para consultas específicas de Aniping, puedes escribir además a aniping@koudt.dev.',
        'For any question about these terms, write to us at hello.world@koudt.dev. For Aniping-specific inquiries, you can also write to aniping@koudt.dev.'
      ),
    ],
  },
];
