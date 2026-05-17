# Koudt

Sitio estático oficial de Koudt construido con Astro, TypeScript y CSS moderno.

## Requisitos

- Node.js 20 o superior
- npm

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

El build genera la carpeta `dist/`.

## Deploy

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

Si quieres que Cloudflare Pages publique siempre el último commit al hacer `push`, este repo ya incluye el workflow:

- `.github/workflows/deploy-cloudflare-pages.yml`

Configura en GitHub antes del primer push:

1. Secret `CLOUDFLARE_API_TOKEN`
2. Secret `CLOUDFLARE_ACCOUNT_ID`
3. Repository variable `CLOUDFLARE_PAGES_PROJECT`

Luego:

- cada `push` a `main` despliega producción
- cada Pull Request a `main` genera un preview deployment

La versión de Node quedó fijada en:

- `.node-version`
- `.nvmrc`
- `package.json > engines.node`

### GitHub Pages

La configuración usa:

- `site: "https://koudt.dev"`
- `base: process.env.BASE_PATH || "/"`

Si despliegas en un repositorio de proyecto como `koudt-web`, define la variable:

- `BASE_PATH=/koudt-web/`

Si despliegas en dominio raíz o Cloudflare Pages, no necesitas cambiar nada.

## Estructura

- `src/components`: layout, header, footer, botones y cards
- `src/data`: datos de proyectos, navegación y utilidades de idioma
- `src/pages`: páginas estáticas
- `src/styles`: CSS global y animaciones
- `public/assets`: imágenes exportadas desde Stitch

## Agregar proyectos

Los proyectos se administran desde `src/data/projects.ts`.

Para agregar uno nuevo:

1. Añade la imagen en `public/assets/images/`.
2. Crea un nuevo objeto dentro de `projects` con:
   - `slug`
   - `kind`
   - `status`
   - `name`
   - `description.es` y `description.en`
   - `features.es` y `features.en`
   - `tech`
   - `image`
   - `imageAlt.es` y `imageAlt.en`
   - `icon`
   - `externalHref` si debe enlazar a una web pública
3. El sitio generará automáticamente:
   - la tarjeta en home y `/projects/`
   - la versión en inglés en `/en/projects/`
   - la página SEO individual en `/projects/[slug]/`
   - la página SEO individual en `/en/projects/[slug]/`
   - las URLs en el sitemap

Si no quieres tocar textos manualmente en varias páginas, no lo hagas: el flujo correcto es editar solo `src/data/projects.ts`.
