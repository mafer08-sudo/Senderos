import { Service, signal } from '@angular/core';

@Service()
export class Config {
  private readonly betaActiva = signal(false);
  readonly beta = this.betaActiva.asReadonly();
  activarBeta(): void { this.betaActiva.set(true); }
  desactivarBeta(): void { this.betaActiva.set(false); }
}
