import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Sesion } from '../../servicios/sesion';

@Component({
  standalone: true,
  template: `
    <h1>Acceso para guías</h1>
    <p>Zona de administración del club.</p>
    <button type="button" (click)="entrar()">Entrar como guía de demostración</button>
  `
})
export class Login {
  readonly volver = input<string>();
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  protected entrar(): void {
    this.sesion.iniciar();
    void this.router.navigateByUrl(this.volver() ?? '/admin');
  }
}
