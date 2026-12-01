import type { APIRoute } from 'astro';
import cliente from '../data/cliente.json';

export const GET: APIRoute = () => {
  const baseUrl = (cliente.seo?.url_site || 'https://denilson48mgok-oss.github.io/autoescola-objetiva').replace(/\/+$/, '');

  const body = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${baseUrl}/sitemap-index.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
