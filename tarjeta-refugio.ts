import { Component, input, output } from '@angular/core';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-tarjeta-refugio',
  standalone: true,
  template: `
    <article class="tarjeta">
      <h3>{{ refugio().nombre }}</h3>
      <p>Capacidad: {{ refugio().capacidad }} personas</p>
      @if (refugio().tieneAgua) { <p class="estado">Con agua</p> }
      <ul>
        @for (sv of refugio().servicios; track sv) { <li>{{ sv }}</li> }
        @empty { <li>Sin servicios</li> }
      </ul>
      <button type="button" (click)="reservar.emit(refugio().id)">Reservar</button>
    </article>
  `,
  styles: [`.tarjeta{background:white;border:1px solid #dbe3ec;border-radius:14px;padding:1rem}.estado{color:#167344;font-weight:700}`]
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();
}
