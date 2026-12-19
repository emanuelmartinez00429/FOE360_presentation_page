export type ServiceIconKey = 'web' | 'desktop' | 'security' | 'network';

export interface Servicio {
  id: string;
  titulo: string;
  resumenCorto: string;
  descripcion: string;
  etiqueta: string;
  icono: ServiceIconKey;
  destacadoBento?: boolean;
  notaBento?: string;
  necesidades: string[];
  alcance: string[];
  exclusiones: string[];
  entregables: string[];
  proyectoRelacionado: {
    nombre: string;
    href: string;
  };
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'desarrollo-web',
    titulo: 'Diseño web y aplicaciones a medida',
    resumenCorto:
      'Sitios corporativos rápidos orientados a SEO y aplicaciones web construidas para la operación real de tu empresa.',
    descripcion:
      'Creamos sitios informativos rápidos preparados para posicionamiento en Google y sistemas web a medida sobre contratos claros y bases de datos seguras.',
    etiqueta: 'WEB · SEO · SISTEMAS',
    icono: 'web',
    destacadoBento: true,
    notaBento: 'HTML estático · SEO técnico · Rendimiento p75',
    necesidades: [
      'Sitio corporativo profesional que cargue rápido en móvil y convierta visitas en consultas reales.',
      'Aplicaciones web internas o portales de gestión adaptados al flujo de trabajo del negocio.',
      'Reemplazar hojas de cálculo y procesos manuales por sistemas con reglas consistentes.',
    ],
    alcance: [
      'Arquitectura de información, diseño responsivo móvil y escritorio y desarrollo frontend/backend.',
      'Configuración técnica de SEO (metadatos, sitemap, estructura semántica y optimización de imágenes).',
      'Despliegue en infraestructura estática o en la nube con HTTPS y encabezados de seguridad.',
    ],
    exclusiones: [
      'Gestión continua de campañas pagas (Google Ads / redes sociales).',
      'Redacción publicitaria masiva o creación de contenido de blog periódico fuera del alcance acordado.',
    ],
    entregables: [
      'Código fuente documentado bajo control de versiones.',
      'Sitio o aplicación desplegada y verificada en móvil y escritorio.',
      'Guía básica de actualización de contenidos y operación.',
    ],
    proyectoRelacionado: {
      nombre: 'FOE 360',
      href: '/proyectos#foe-360',
    },
  },
  {
    id: 'escritorio-multiplataforma',
    titulo: 'Escritorio multiplataforma',
    resumenCorto:
      'Aplicaciones .NET modernas para operar en Windows, macOS y Linux sin atarse a un solo sistema.',
    descripcion:
      'Desarrollamos y modernizamos aplicaciones de escritorio sobre .NET, WPF y Avalonia con lógica desacoplada de la interfaz para reducir deuda técnica y ampliar compatibilidad.',
    etiqueta: '.NET · AVALONIA · WPF',
    icono: 'desktop',
    necesidades: [
      'Software de escritorio ágil para operación diaria en planta, bodega o punto de venta.',
      'Modernización gradual de aplicaciones WinForms o WPF sin detener la operación del negocio.',
      'Preparar sistemas existentes para correr en Windows, macOS y Linux desde un núcleo compartido.',
    ],
    alcance: [
      'Diseño de arquitectura limpia y MVVM separando dominio, datos e interfaz.',
      'Migración incremental pantalla por pantalla con pruebas automatizadas.',
      'Integración con bases de datos relacionales, impresión y canales de actualización controlada.',
    ],
    exclusiones: [
      'Soporte a versiones de sistemas operativos fuera de ciclo de mantenimiento oficial.',
      'Integración con hardware propietario sin documentación o SDK del fabricante.',
    ],
    entregables: [
      'Núcleo de negocio desacoplado y suite de pruebas automatizadas.',
      'Aplicación de escritorio empaquetada y verificable.',
      'Documentación de arquitectura y procedimiento de despliegue.',
    ],
    proyectoRelacionado: {
      nombre: 'Portal de Pesajes y Recepción',
      href: '/proyectos#portal-pesajes',
    },
  },
  {
    id: 'auditorias-seguridad',
    titulo: 'Auditorías de seguridad y DevSecOps',
    resumenCorto:
      'Revisión de permisos, protección de datos y endurecimiento para aplicaciones web, Java, C# y escritorio.',
    descripcion:
      'Evaluamos riesgos de control de acceso, exposición de credenciales y fallas de configuración en aplicaciones y bases de datos, acompañando la corrección con controles verificables.',
    etiqueta: 'AUDITORÍA · DEVSECOPS',
    icono: 'security',
    necesidades: [
      'Detectar permisos abiertos, fuga de secretos o fallas de aislamiento antes de salir a producción.',
      'Endurecer permisos en bases de datos (SQL y NoSQL), lógica de servidor y manejo de sesiones.',
      'Incorporar controles automáticos de seguridad en el flujo diario de desarrollo.',
    ],
    alcance: [
      'Revisión técnica de aplicaciones web, Java, C#/.NET, clientes de escritorio y bases de datos relacionales o NoSQL.',
      'Evaluación de control de acceso, inyección, manejo de credenciales y configuración de despliegue.',
      'Informe priorizado por impacto con pasos reproducibles y acompañamiento en la remediación.',
    ],
    exclusiones: [
      'Emisión de certificaciones formales de cumplimiento (como ISO 27001 o PCI QSA).',
      'Pruebas intrusivas sobre infraestructura de terceros sin autorización escrita previa.',
    ],
    entregables: [
      'Informe técnico y ejecutivo de hallazgos priorizados con evidencia.',
      'Plan de mitigación y verificación posterior de correcciones acordadas.',
      'Controles base recomendados para repositorio y CI/CD.',
    ],
    proyectoRelacionado: {
      nombre: 'FOE 360',
      href: '/proyectos#foe-360',
    },
  },
  {
    id: 'infraestructura-redes',
    titulo: 'Infraestructura e instalación de redes',
    resumenCorto:
      'Redes locales confiables para oficinas y comercios en Honduras, listas para operar tus sistemas en sitio.',
    descripcion:
      'Diseñamos, instalamos y ordenamos redes locales para oficinas, bodegas y comercios en Honduras, asegurando conectividad estable para equipos de trabajo y puntos de venta.',
    etiqueta: 'REDES · PRESENCIAL HN',
    icono: 'network',
    destacadoBento: true,
    notaBento: 'Cableado estructurado · Red local · Soporte presencial en Honduras',
    necesidades: [
      'Montar una red local ordenada y confiable al abrir o ampliar una oficina o comercio.',
      'Corregir caídas frecuentes, cableado desordenado o cobertura inestable en áreas operativas.',
      'Preparar la red local antes de desplegar sistemas de caja, inventario o pesaje en sitio.',
    ],
    alcance: [
      'Levantamiento presencial en sitio en Honduras y diseño de topología de red local.',
      'Instalación, configuración de equipos de red, segmentación básica y pruebas de estabilidad.',
      'Puesta en marcha coordinada con los equipos de trabajo del comercio u oficina.',
    ],
    exclusiones: [
      'Obra civil mayor o permisos municipales de construcción.',
      'Provisión directa del servicio de enlace a internet (ISP).',
    ],
    entregables: [
      'Red local instalada, etiquetada y probada en cada punto operativo.',
      'Mapa básico de conexiones y configuración entregada al responsable.',
      'Recomendaciones de respaldo y mantenimiento preventivo.',
    ],
    proyectoRelacionado: {
      nombre: 'Portal de Pesajes y Recepción',
      href: '/proyectos#portal-pesajes',
    },
  },
];

export const FAQ_CONTRATACION = [
  {
    pregunta: '¿Quién es el dueño del código y los datos al finalizar un desarrollo a medida?',
    respuesta:
      'En desarrollos a medida, la propiedad del código fuente y de los datos queda definida explícitamente en la propuesta y el contrato antes de iniciar. Entregamos repositorio documentado y acceso a los entornos acordados.',
  },
  {
    pregunta: '¿Cómo manejan los cambios de alcance durante el proyecto?',
    respuesta:
      'Trabajamos sobre un alcance escrito por etapas. Si surge una necesidad nueva a mitad del camino, evaluamos juntos su impacto en tiempo y presupuesto antes de incorporarla, evitando desvíos ocultos.',
  },
  {
    pregunta: '¿Qué incluye el soporte posterior a la entrega?',
    respuesta:
      'Cada propuesta detalla el período de garantía por defectos del alcance entregado y, si el cliente lo requiere, un esquema opcional de mantenimiento evolutivo y acompañamiento operativo.',
  },
  {
    pregunta: '¿Atienden solo en Honduras o también de forma remota?',
    respuesta:
      'Prestamos instalación de redes y visitas técnicas de forma presencial en Honduras, y ejecutamos desarrollo de software, modernización y auditorías tanto en Honduras como de forma remota.',
  },
];
