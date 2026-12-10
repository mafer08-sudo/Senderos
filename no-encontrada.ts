import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Página no encontrada</h1>
    <p>No encontramos la dirección: <code>{{ url }}</code></p>
    <a routerLink="/guia">Consultar la guía de seguridad</a>
  `
})
export class NoEncontrada {
  protected readonly url = inject(Router).url;
}
