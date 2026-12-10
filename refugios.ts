import { Refugio } from '../modelos/refugio';

export const REFUGIOS: Refugio[] = [
  { id: 'refugio-alto', nombre: 'Refugio Alto', capacidad: 12, senderoId: 'canon-viento', tieneAgua: true, servicios: ['camas', 'cocina', 'baños'] },
  { id: 'refugio-laguna', nombre: 'Refugio de la Laguna', capacidad: 8, senderoId: 'laguna-condor', tieneAgua: false, servicios: ['camas'] }
];
