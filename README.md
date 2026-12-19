# SYS FOE — Sitio corporativo (`solutionsfoe.com`)

Sitio web corporativo estático de **SYS FOE** construido con **Astro**, **TypeScript** y **Tailwind CSS v4**, preparado para despliegue en **Cloudflare Workers Static Assets**.

## Comandos

```bash
npm install
npm run dev      # Servidor local en http://localhost:4321
npm run check    # Verificación de tipos TypeScript y plantillas Astro
npm run build    # Genera dist/ con HTML estático, sitemap e imágenes AVIF/WebP
npm run preview  # Previsualiza el build de producción
```

## Capturas optimizadas de proyectos

Las capturas de inicio de **FOE 360** (`src/assets/proyectos/foe360-inicio.jpg`) y **Portal de Pesajes y Recepción** (`src/assets/proyectos/portal-pesajes-inicio.png`) se procesan automáticamente con `astro:assets` (`<Picture formats={['avif', 'webp']} widths={[480, 768, 1280]} />`) al ejecutar `npm run build`. Para actualizar cualquiera de ellas, reemplaza el archivo en `src/assets/proyectos/` y vuelve a compilar.

## Antes de publicar en producción

- Actualizar `correo` y `whatsappUrl` reales en `src/data/sitio.ts`.
- Confirmar autorización escrita de marca para el logotipo visible en `src/assets/proyectos/portal-pesajes-inicio.png` (o sustituirlo por una captura anonimizada antes del despliegue público).
- Desplegar `dist/` en Cloudflare Workers Static Assets usando `wrangler.jsonc`.
