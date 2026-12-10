import { Component, signal } from '@angular/core';
import { ConCambios } from '../../guardas/con-cambios';

@Component({
  standalone: true,
  template: `
    <h2>Planear salida</h2>
    <label>Fecha de salida <input type="date" (input)="cambiar()"></label>
    <label>Número de caminantes <input type="number" min="1" (input)="cambiar()"></label>
    <label>Notas <textarea (input)="cambiar()" placeholder="Equipo, punto de encuentro…"></textarea></label>
    <button type="button" (click)="guardar()">Guardar plan</button>
    @if (guardado()) { <p role="status">Plan guardado.</p> }
  `
})
export default class Planear implements ConCambios {
  private readonly cambios = signal(false);
  protected readonly guardado = signal(false);
  cambiar(): void { this.cambios.set(true); this.guardado.set(false); }
  guardar(): void { this.cambios.set(false); this.guardado.set(true); }
  tieneCambios(): boolean { return this.cambios(); }
}
