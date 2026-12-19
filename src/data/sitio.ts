export interface NavItem {
  label: string;
  href: string;
}

export const SITIO = {
  nombre: 'SYS FOE',
  dominio: 'solutionsfoe.com',
  urlBase: 'https://solutionsfoe.com',
  descripcionDefault:
    'Desarrollo de software a medida, aplicaciones de escritorio multiplataforma, auditorías de seguridad e instalación de redes empresariales en Honduras y a distancia.',
  ctaPrincipal: 'Hablemos de tu proyecto',
  // Sustituir correo y enlace de WhatsApp por los canales oficiales antes de publicar en producción.
  correo: 'contacto@solutionsfoe.com',
  whatsappUrl: 'https://wa.me/50400000000?text=Hola%20SYS%20FOE%2C%20quiero%20consultar%20por%20un%20proyecto.',
  foe360Url: 'https://foe360.solutionsfoe.com',
  ubicacion: 'Honduras · Atención presencial y remota',
  anio: 2026,
} as const;

export const NAVEGACION: NavItem[] = [
  { label: 'Servicios', href: '/servicios' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Cómo trabajamos', href: '/como-trabajamos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
];
