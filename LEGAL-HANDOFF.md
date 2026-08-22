# Entrega para revisión legal — koudt.dev, Aniping, Saldados

Generado el 2026-08-21. Este documento resume el trabajo hecho en `src/data/legal/` (Política de Privacidad y Términos y Condiciones, ES/EN, con anexos por producto) para que un abogado pueda revisar y corregir en vez de redactar desde cero. No sustituye asesoría legal profesional.

## 1. Quién redactó esto y bajo qué supuestos

El contenido fue redactado por un asistente de IA (Claude) a partir de una auditoría técnica real de los tres productos (koudt.dev, Aniping, Saldados) — no es texto genérico de plantilla. Los supuestos de partida:

- **Figura legal:** persona natural / freelance, sin sociedad registrada.
- **País de operación del titular:** Perú → Ley N.º 29733 (Ley de Protección de Datos Personales) como marco principal.
- **Hosting de los backends de Aniping y Saldados:** Estados Unidos (VPS).
- **Proveedor de correo transaccional (ambas apps):** Brevo (Sendinblue SAS, Francia).
- **Cobertura normativa pedida:** GDPR/UK GDPR, CCPA/CPRA, LGPD (Brasil), LFPDPPP (México), Ley 1581 (Colombia), COPPA/edad mínima, y el Reglamento (UE) 2024/1689 (AI Act) para transparencia de IA.
- **Regla de conflicto entre normativas:** cuando dos marcos exigen cosas distintas para el mismo tratamiento, se aplica la regla más protectora dentro de la propia región del usuario (no la más estricta a nivel global). Ver el punto 4.

## 2. Dónde vive el contenido

```
src/data/legal/
  types.ts          — tipo LegalSection / LegalBlock (bilingüe, párrafos y listas)
  common.ts          — identidad, alcance, proveedores comunes, transferencias
                        internacionales, retención, seguridad, derechos, marco
                        normativo por región, menores, cambios, contacto
  website.ts         — qué recopila koudt.dev en sí (formulario de contacto)
  aniping.ts         — anexo Aniping (cuenta, biblioteca, notificaciones,
                        recomendaciones/perfil de afinidad, IA, terceros)
  saldados.ts         — anexo Saldados (modo invitado, datos financieros,
                        datos de terceros que el usuario introduce, IA, terceros)
  monetization.ts     — suscripciones futuras, publicidad, reembolsos
  ai.ts               — postura general de IA (AI Act, no scoring, no entrenamiento
                        sin consentimiento)
  compose.ts          — arma cada documento final combinando los módulos de arriba
```

Documentos publicados (ES y EN cada uno):

| Ruta | Contenido |
|---|---|
| `/privacy/`, `/terms/` | Documento maestro: cubre el sitio + Aniping + Saldados. Es la URL que **ya está compilada dentro del binario publicado de Saldados v1.2.14** (`mobile/src/koudt.tsx`), así que tiene que existir con este contenido sí o sí. |
| `/legal/aniping/privacy/`, `/legal/aniping/terms/` | Solo Aniping. Pensada para la ficha de App Store / Play Store. |
| `/legal/saldados/privacy/`, `/legal/saldados/terms/` | Solo Saldados. Misma función. |
| `/legal/` | Índice que enlaza a todo lo anterior. |

## 3. Estado de los datos del titular

**Actualizado 2026-08-21 — ya cargado en `src/data/legal/common.ts` y publicado en el sitio:**

1. **Nombre completo y documento de identidad del titular** — Jair Edson Revilla Arroyo, DNI 47681389. Cargado en la sección "Responsable del tratamiento" (Privacidad) y en "Identificación y aceptación" (Términos).
2. **Domicilio fiscal en Perú** — Av. Mello Franco 630, Departamento 1608, Jesús María, Lima, Perú. Cargado en las mismas secciones.

**Sigue pendiente, marcado en el texto como "en trabajo" en vez de bloquear la publicación:**

3. **Representante en la Unión Europea conforme al art. 27 del RGPD** — el texto dice explícitamente que se está evaluando si el volumen de usuarios europeos lo hace necesario. No se ha designado uno.
4. **Libro de Reclamaciones** (Ley N.º 29571, Código de Protección y Defensa del Consumidor de Perú) — el texto de Términos dice que se está trabajando en habilitarlo antes de ofrecer cobros en Perú. El canal aún no existe.

Un abogado debería revisar si (3) y (4) necesitan resolverse antes de lanzar cobros/suscripciones, o si pueden quedar así mientras el servicio siga siendo gratuito.

## 4. Decisiones de conflicto normativo y su razón

Tal como se pidió, se optó por la interpretación más comercial/favorable al negocio cuando dos normas chocaban, dejando explícito por qué la otra no aplica igual:

- **Desistimiento de 14 días de la UE vs. política de reembolsos de Apple/Google.** Se reconoce el derecho de desistimiento para consumidores de la Unión Europea (es obligatorio, Directiva 2011/83/UE, y no se puede excluir contractualmente salvo que el usuario acepte expresamente el inicio inmediato del servicio digital, lo cual también se documenta como excepción válida). Fuera de la UE, el reembolso se rige por la política estándar de la tienda, porque Apple/Google son el comercio de registro de la transacción y Koudt no procesa el cobro directamente — no tiene sentido prometer un reembolso que Koudt no puede ejecutar.
- **Consentimiento previo para publicidad (modelo UE) vs. modelo de exclusión posterior (modelo EE.UU.).** Se segmentó por región en vez de aplicar el estándar más estricto (opt-in) a todo el mundo: UE/Reino Unido con consentimiento previo explícito, EE.UU. y el resto con exclusión (opt-out) disponible en ajustes. Es la práctica estándar de la industria y evita fricción innecesaria a usuarios donde no es legalmente exigida.

## 5. Puntos de mayor riesgo, en orden de importancia

1. **Saldados ya enlaza en producción a `/privacy/` y `/terms/`.** No hay margen para retrasar la publicación de estas dos páginas sin dejar un enlace roto dentro de una app ya en la tienda.
2. **Datos de terceros en Saldados** (contactos del usuario: nombre, teléfono, correo, foto de la persona con la que se registra un préstamo). Es la cláusula más delicada del documento — el usuario, no Koudt, es quien decide introducir esos datos, y el texto lo deja así explícitamente, pero un abogado debería confirmar que esta distribución de responsabilidad es sostenible en las jurisdicciones de mayor exposición (UE en particular).
3. **Clasificación de la futura función de voz de Saldados (Gemini) bajo el AI Act.** El texto insiste, de forma defensiva, en que ninguna función de IA evalúa solvencia crediticia — si el producto se desviara de eso en el futuro, la clasificación de riesgo cambiaría y con ella las obligaciones. Revisar antes de construir esa función, no después.
4. **Perú: falta el Libro de Reclamaciones** antes de cobrar a consumidores peruanos (ver punto 3.4).

## 6. Qué NO cubre este documento

- No es una auditoría de seguridad técnica.
- No revisa los Términos de Servicio de Apple/Google que Koudt acepta como desarrollador (Apple Developer Program License Agreement, Google Play Developer Distribution Agreement).
- No cubre aspectos fiscales/tributarios de facturar suscripciones desde Perú.
- Los hallazgos técnicos de cumplimiento dentro de cada app (borrado de cuenta en Aniping, manifiesto de privacidad de iOS en Saldados) están documentados por separado en `COMPLIANCE-GAPS.md` dentro de cada repo de app, no aquí.
