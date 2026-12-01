import type { APIRoute } from 'astro';
import cliente from '../data/cliente.json';

export const GET: APIRoute = () => {
  const baseUrl = (cliente.seo?.url_site || 'https://denilson48mgok-oss.github.io/autoescola-objetiva').replace(/\/+$/, '');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
  </url>
  <url>
    <loc>${baseUrl}/privacidade/</loc>
  </url>
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
