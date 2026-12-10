import { Sendero } from '../modelos/sendero';

export const SENDEROS: Sendero[] = [
  { id: 'canon-viento', nombre: 'Cañón del Viento', region: 'Cordillera Central', distanciaKm: 12.5, dificultad: 'alta', descripcion: 'Un recorrido exigente entre miradores y bosque altoandino.', recomendado: true },
  { id: 'laguna-condor', nombre: 'Laguna del Cóndor', region: 'Páramo', distanciaKm: 8.2, dificultad: 'media', descripcion: 'Una caminata de altura hasta una laguna rodeada de frailejones.', recomendado: true },
  { id: 'cascada-escondida', nombre: 'Cascada Escondida', region: 'Bosque húmedo', distanciaKm: 4.3, dificultad: 'baja', descripcion: 'Un sendero corto que termina en una cascada natural.', recomendado: true }
];
