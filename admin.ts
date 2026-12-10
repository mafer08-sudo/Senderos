import { Component, inject } from '@angular/core';
import { Sesion } from '../../servicios/sesion';

@Component({
  standalone: true,
  template: `
    <h1>Panel de guías</h1><p>Área de administración del club.</p>
    <button type="button" (click)="salir()">Cerrar sesión</button>
  `
})
export class Admin {
  private readonly sesion = inject(Sesion);
  protected salir(): void { this.sesion.cerrar(); }
}
