import { Service, computed, signal } from '@angular/core';

export interface ObjetoMochila { nombre: string; listo: boolean; }

@Service()
export class Mochila {
  private readonly estado = signal<ObjetoMochila[]>([
    { nombre: 'Agua', listo: false },
    { nombre: 'Linterna', listo: false }
  ]);
  readonly lista = this.estado.asReadonly();
  readonly faltan = computed(() => this.estado().filter(o => !o.listo).length);

  agregar(nombre: string): void {
    const limpio = nombre.trim();
    if (!limpio || this.estado().some(o => o.nombre.toLowerCase() === limpio.toLowerCase())) return;
    this.estado.update(lista => [...lista, { nombre: limpio, listo: false }]);
  }
  marcar(nombre: string): void {
    this.estado.update(lista => lista.map(o => o.nombre === nombre ? { ...o, listo: !o.listo } : o));
  }
}
