import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;

  return new Response(
    JSON.stringify({
      name: 'Koudt',
      short_name: 'Koudt',
      start_url: base,
      display: 'standalone',
      background_color: '#F8F9FF',
      theme_color: '#484CA8',
      lang: 'es',
      icons: [
        {
          src: `${base}assets/images/logo.png`,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: `${base}assets/images/logo.png`,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    }),
    {
      headers: {
        'Content-Type': 'application/manifest+json; charset=utf-8',
      },
    }
  );
};
