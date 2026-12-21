import type { APIRoute } from 'astro';
import { ruta } from '../ruta';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(ruta('/sitemap-index.xml'), site);
  return new Response(`User-agent: *
Allow: /

Sitemap: ${sitemap}
`);
};
