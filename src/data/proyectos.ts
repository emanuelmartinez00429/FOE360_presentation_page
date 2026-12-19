import type { ImageMetadata } from 'astro';
import foe360Inicio from '../assets/proyectos/foe360-inicio.jpg';
import portalPesajesInicio from '../assets/proyectos/portal-pesajes-inicio.png';
// Importaciones previstas para completar la galería de FOE 360
// (capturas con datos ficticios; objetivo <= 80 KB cada vista de galería):
// import foe360Dashboard from '../assets/proyectos/foe360-dashboard.webp';
// import foe360Pos from '../assets/proyectos/foe360-pos.webp';
// import foe360Inventario from '../assets/proyectos/foe360-inventario.webp';
// import foe360Facturacion from '../assets/proyectos/foe360-facturacion.webp';
// import foe360Configuracion from '../assets/proyectos/foe360-configuracion.webp';

export interface GaleriaItem {
  id: string;
  titulo: string;
  descripcion: string;
  screenshot?: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Proyecto {
  id: string;
  categoria: string;
  nombre: string;
  titularBeneficio: string;
  resumenInicio: string;
  contexto: string;
  problema: string;
  participacion: string;
  solucion: string;
  evidencia: string[];
  stackTecnico: string[];
  screenshot?: ImageMetadata;
  screenshotAlt: string;
  screenshotCaption: string;
  placeholderNota?: string;
  galeria?: GaleriaItem[];
  ctaTexto: string;
  ctaHref: string;
  enlaceExterno?: {
    texto: string;
    href: string;
  };
}

export const PROYECTOS: Proyecto[] = [
  {
    id: 'foe-360',
    categoria: 'PRODUCTO PROPIO',
    nombre: 'FOE 360',
    titularBeneficio: 'El control de tu negocio, en un solo lugar.',
    resumenInicio:
      'Ventas, inventario y facturación SAR para comercios con múltiples sucursales en Honduras. Diseñado para agilizar caja y mantener cada tienda separada y ordenada.',
    contexto:
      'Producto propio de SYS FOE orientado a abarroterías, ferreterías y farmacias en Honduras que necesitan operar varias sucursales con control real de inventario y cumplimiento fiscal SAR.',
    problema:
      'Muchos comercios crecen con hojas sueltas o sistemas rígidos donde mezclar sucursales, calcular impuestos por producto o proteger datos entre empresas genera errores diarios.',
    participacion:
      'Diseño integral de producto, arquitectura de base de datos multiempresa, migración gradual hacia escritorio multiplataforma y controles de seguridad DevSecOps.',
    solucion:
      'Aplicación de escritorio en migración de .NET WinForms hacia Avalonia multiplataforma (Windows, macOS y Linux) conectada a PostgreSQL/Supabase con aislamiento por empresa y cálculos críticos centralizados en el servidor.',
    evidencia: [
      'Núcleo de negocio desacoplado de la interfaz gráfica para facilitar pruebas y portabilidad.',
      'Políticas de aislamiento multiempresa y pruebas SQL automatizadas en entorno controlado.',
      'Manejo de impuestos por producto, compras y transición programada de régimen fiscal.',
    ],
    stackTecnico: ['.NET 10', 'Avalonia', 'PostgreSQL', 'Supabase RLS', 'DevSecOps'],
    // Vista de Punto de Venta para /proyectos; conserva temporalmente foe360Inicio
    // hasta incorporar la captura dedicada `src/assets/proyectos/foe360-pos.webp` o `.png`.
    screenshot: foe360Inicio,
    screenshotAlt: 'Pantalla de inicio de FOE 360 en modo oscuro con menú lateral y tarjetas de ventas, entradas y salidas, más vendidos y cobertura de inventario',
    screenshotCaption: 'FOE 360 · PANTALLA DE INICIO',
    // Vistas planificadas para la galería de /proyectos (presupuesto <= 80 KB por captura, datos ficticios).
    // ProjectGallery omite automáticamente cualquier vista sin `screenshot` asignado.
    galeria: [
      {
        id: 'panel-principal',
        titulo: 'Panel principal',
        descripcion: 'Resumen diario de ventas, movimientos de inventario y cobertura por sucursal.',
        // screenshot: foe360Dashboard,
        alt: 'Panel principal de FOE 360 con indicadores de ventas y cobertura de inventario usando datos ficticios',
        caption: 'FOE 360 · PANEL PRINCIPAL',
      },
      {
        id: 'punto-de-venta',
        titulo: 'Punto de venta',
        descripcion: 'Flujo ágil de caja con búsqueda de productos, impuestos diferenciados y control de stock en tiempo real.',
        // screenshot: foe360Pos,
        alt: 'Vista de Punto de Venta de FOE 360 con carrito de compra y totales usando datos ficticios',
        caption: 'FOE 360 · PUNTO DE VENTA',
      },
      {
        id: 'inventario',
        titulo: 'Inventario',
        descripcion: 'Gestión de existencias por sucursal y bodega, entradas, salidas y alertas de reposición.',
        // screenshot: foe360Inventario,
        alt: 'Módulo de inventario de FOE 360 con catálogo y existencias por bodega usando datos ficticios',
        caption: 'FOE 360 · INVENTARIO',
      },
      {
        id: 'facturacion',
        titulo: 'Facturación',
        descripcion: 'Emisión y consulta de comprobantes fiscales SAR con transición programada de régimen tributario.',
        // screenshot: foe360Facturacion,
        alt: 'Módulo de facturación SAR de FOE 360 con listado de comprobantes de demostración',
        caption: 'FOE 360 · FACTURACIÓN',
      },
      {
        id: 'configuracion',
        titulo: 'Configuración',
        descripcion: 'Administración multiempresa de sucursales, roles de acceso y parámetros operativos.',
        // screenshot: foe360Configuracion,
        alt: 'Pantalla de configuración multiempresa y roles de acceso en FOE 360 con datos ficticios',
        caption: 'FOE 360 · CONFIGURACIÓN',
      },
    ],
    ctaTexto: 'Ver caso de ingeniería',
    ctaHref: '/proyectos#foe-360',
    enlaceExterno: {
      texto: 'Sitio comercial de FOE 360',
      href: 'https://foe360.solutionsfoe.com',
    },
  },
  {
    id: 'portal-pesajes',
    // IMPORTANTE (Bimbo Pesaje Honduras): verificar autorización escrita para el uso de marca
    // o interfaces antes de publicar capturas adicionales y no incluir datos operativos reales.
    categoria: 'SOFTWARE A MEDIDA · OPERACIÓN INDUSTRIAL',
    nombre: 'Portal de Pesajes y Recepción',
    titularBeneficio: 'Control de planta y recepciones en tiempo real.',
    resumenInicio:
      'Centraliza el registro de pesajes, el catálogo de productos, los permisos por usuario y la reportería operativa desde un portal interno de escritorio.',
    contexto:
      'Sistema interno de escritorio construido para agilizar el control operativo diario de pesajes, recepciones de camiones, usuarios y catálogo de productos en planta.',
    problema:
      'Registrar pesajes, pesos tara y recepciones abiertas sin controles estrictos por rol provoca inconsistencias en inventario, registros duplicados y falta de trazabilidad.',
    participacion:
      'Desarrollo y evolución de la aplicación de escritorio, modelado transaccional de reglas de pesaje, permisos por acción, bitácora y flujo de entrega continua.',
    solucion:
      'Portal de escritorio en .NET y WPF con arquitectura en capas separadas (UI, aplicación, dominio y datos), operaciones idempotentes en PostgreSQL/Supabase, notificaciones en tiempo real y actualizaciones automáticas con Velopack.',
    evidencia: [
      'Separación estricta de capas e inyección de dependencias para mantener el sistema auditable.',
      'Reglas de recepciones abiertas, cálculo de peso tara y bitácora detallada en base de datos.',
      'Control de acceso por rol (RBAC) y despliegue automatizado por versiones.',
    ],
    stackTecnico: ['.NET 10', 'WPF', 'Arquitectura Limpia', 'Supabase RBAC', 'Velopack'],
    screenshot: portalPesajesInicio,
    screenshotAlt: 'Pantalla de inicio del Portal de Pesajes y Recepción con menú lateral de Usuarios, Productos, Pesajes y Reportería',
    screenshotCaption: 'PORTAL DE PESAJES · PANTALLA DE INICIO',
    ctaTexto: 'Ver caso técnico',
    ctaHref: '/proyectos#portal-pesajes',
  },
];
