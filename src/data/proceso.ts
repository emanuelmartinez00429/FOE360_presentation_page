export interface PasoProceso {
  titulo: string;
  resumenInicio: string;
  detalle: string;
  queRecibeElCliente: string;
}

export const PASOS_PROCESO: PasoProceso[] = [
  {
    titulo: 'Entendemos tu negocio.',
    resumenInicio: 'Identificamos el problema, el contexto operativo y las necesidades reales antes de proponer tecnología.',
    detalle:
      'Arrancamos con una conversación directa para comprender qué falla hoy, quién usa el sistema o la red y qué restricciones operativas existen en tu empresa.',
    queRecibeElCliente: 'Diagnóstico claro del problema y objetivos verificables.',
  },
  {
    titulo: 'Definimos el alcance.',
    resumenInicio: 'Acordamos entregables por etapa, tiempos claros y cómo gestionar cambios si el proyecto evoluciona.',
    detalle:
      'Documentamos qué entra en la primera entrega, qué queda fuera de esta fase y el mecanismo explícito para aprobar cualquier cambio de alcance antes de ejecutarlo.',
    queRecibeElCliente: 'Propuesta escrita por etapas, exclusiones y reglas de cambio de alcance.',
  },
  {
    titulo: 'Construimos y verificamos.',
    resumenInicio: 'Desarrollamos con entregas revisables y comprobamos cada criterio de aceptación y seguridad.',
    detalle:
      'Avanzamos en hitos demostrables donde el cliente valida avances reales. Aplicamos pruebas, revisión técnica y criterios de seguridad DevSecOps antes de pasar a producción.',
    queRecibeElCliente: 'Avances demostrables, verificación de aceptación y controles de seguridad.',
  },
  {
    titulo: 'Entregamos y acompañamos.',
    resumenInicio: 'Dejamos documentación ordenada, propiedad del código clara y soporte posterior al lanzamiento.',
    detalle:
      'Realizamos la puesta en marcha, entregamos documentación comprensible y dejamos claras las condiciones de garantía, propiedad intelectual y soporte post-lanzamiento.',
    queRecibeElCliente: 'Sistema operando, documentación técnica y canal de acompañamiento.',
  },
];
