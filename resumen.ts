import { Component, computed, inject, input } from '@angular/core';
import { Refugios } from '../../servicios/refugios';
import { SENDEROS } from '../../datos/senderos';
import { REFUGIOS } from '../../datos/refugios';

@Component({
  standalone: true,
  template: `
    <h2>Resumen del sendero</h2>
    <p>Información práctica para preparar la caminata.</p>
    <h3>Refugios cercanos</h3>
    @if (servicio.datos.isLoading()) { <p role="status">Cargando refugios…</p> }
    @else if (servicio.datos.error()) { <p role="alert">No fue posible cargar los refugios. Intenta más tarde.</p> }
    @else {
      @for (r of refugios(); track r.id) { <article class="tarjeta"><strong>{{ r.nombre }}</strong> · capacidad {{ r.capacidad }}</article> }
      @if (refugios().length === 0) { <p>No hay refugios registrados para este sendero.</p> }
    }
  `
})
export class ResumenSendero {
  readonly id = input<string>('');
  protected readonly servicio = inject(Refugios);
  protected readonly refugios = computed(() => {
    const id = this.id();
    return this.servicio.datos.hasValue()
      ? this.servicio.datos.value().filter(r => r.senderoId === id)
      : REFUGIOS.filter(r => r.senderoId === id);
  });
}
