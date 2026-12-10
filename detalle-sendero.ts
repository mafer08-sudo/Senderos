import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { SENDEROS } from '../../datos/senderos';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    @if (sendero(); as s) {
      <a routerLink="/senderos">← Volver a senderos</a>
      <h1>{{ s.nombre }}</h1><p>{{ s.descripcion }}</p>
      <p>{{ s.distanciaKm }} km · {{ s.dificultad }} · {{ s.region }}</p>
      <nav class="pestanas">
        <a [routerLink]="['resumen']">Resumen</a>
        <a [routerLink]="['opiniones']">Opiniones</a>
        <a [routerLink]="['planear']">Planear</a>
        <a [routerLink]="['fotos']">Fotos</a>
      </nav>
      <router-outlet />
      <button type="button" (click)="volverLista()">Volver a la lista ordenada</button>
    } @else {
      <h1>Sendero no encontrado</h1><a routerLink="/senderos">Volver</a>
    }
  `
})
export class DetalleSendero {
  readonly id = input.required<string>();
  protected readonly sendero = computed(() => SENDEROS.find(s => s.id === this.id()));
  private readonly router = inject(Router);
  protected volverLista(): void {
    void this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
  }
}
