import { Injectable, computed, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Refugio } from '../modelos/refugio';

@Injectable({ providedIn: 'root' })
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: []
  });
  readonly datos = this.recurso;
  porSendero(id: string): Refugio[] {
    return this.recurso.hasValue()
      ? this.recurso.value().filter(r => r.senderoId === id)
      : [];
  }
}
