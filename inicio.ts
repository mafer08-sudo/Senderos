import { Component, inject, signal } from '@angular/core';
import { SENDEROS } from '../../datos/senderos';
import { REFUGIOS } from '../../datos/refugios';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Mochila } from '../../servicios/mochila';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [TarjetaRefugio, RouterLink],
  template: `
    <section class="hero">
      <p class="eyebrow">CLUB DE MONTAÑA CUMBRE</p>
      <h1>Encuentra tu próximo sendero</h1>
      <p>Rutas de montaña para caminar sin perderse.</p>
      <a routerLink="/senderos" class="boton">Explorar senderos</a>
    </section>
    <section>
      <h2>Senderos destacados ({{ senderos.length }})</h2>
      <div class="rejilla">
        @for (s of senderos; track s.id) {
          <article class="tarjeta">
            <span class="etiqueta">{{ s.dificultad }}</span>
            <h3>{{ s.nombre }}</h3><p>{{ s.descripcion }}</p>
            <p>{{ s.distanciaKm }} km · {{ s.region }}</p>
            <a [routerLink]="['/senderos', s.id]">Ver sendero</a>
          </article>
        }
      </div>
    </section>
    <section>
      <h2>Refugios disponibles ({{ refugios.length }})</h2>
      <div class="rejilla">
        @for (r of refugios; track r.id) {
          <app-tarjeta-refugio [refugio]="r" (reservar)="reservar($event)" />
        }
      </div>
      <p aria-live="polite">Reservas solicitadas: {{ reservas() }}</p>
    </section>
    <section class="tarjeta">
      <h2>Tu mochila</h2>
      <p>Te faltan {{ mochila.faltan() }} objetos.</p>
      @for (o of mochila.lista(); track o.nombre) {
        <label class="fila"><input type="checkbox" [checked]="o.listo" (change)="mochila.marcar(o.nombre)"> {{ o.nombre }}</label>
      }
      <button type="button" (click)="mochila.agregar('Botiquín')">Agregar botiquín</button>
    </section>
  `
})
export class Inicio {
  protected readonly senderos = SENDEROS;
  protected readonly refugios = REFUGIOS;
  protected readonly reservas = signal(0);
  protected readonly mochila = inject(Mochila);
  protected reservar(_id: string): void { this.reservas.update(n => n + 1); }
}
