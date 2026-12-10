import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Favoritos } from '../../servicios/favoritos';
import { SENDEROS } from '../../datos/senderos';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Mis favoritos</h1>
    @for (id of favoritos.lista(); track id) {
      @if (buscar(id); as s) {
        <article class="tarjeta"><a [routerLink]="['/senderos', s.id]">{{ s.nombre }}</a>
          <button type="button" (click)="favoritos.quitar(id)">Quitar</button></article>
      }
    }
    @empty { <p>Aún no guardas senderos favoritos.</p> }
  `
})
export class MisFavoritos {
  protected readonly favoritos = inject(Favoritos);
  protected buscar(id: string) { return SENDEROS.find(s => s.id === id); }
}
