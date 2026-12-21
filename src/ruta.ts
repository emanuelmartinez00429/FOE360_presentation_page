// Las rutas del sitio parten de / y en GitHub Pages incluyen la carpeta del repositorio.
export function ruta(path: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}
