import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { SENDEROS } from '../../datos/senderos';
import { Dificultad } from '../../modelos/sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Senderos</h1>
    <label>Filtrar dificultad
      <select #filtro (change)="catalogo.filtrar($any(filtro.value))">
        <option value="todas">Todas</option><option value="baja">Baja</option>
        <option value="media">Media</option><option value="alta">Alta</option>
      </select>
    </label>
    <label>Orden
      <select #orden [value]="ordenActual()" (change)="cambiarOrden(orden.value)">
        <option value="nombre">A–Z</option><option value="distancia">Más cortos primero</option>
      </select>
    </label>
    <div class="rejilla">
      @for (s of visibles(); track s.id) {
        <article class="tarjeta">
          <span class="etiqueta">{{ s.dificultad }}</span><h2>{{ s.nombre }}</h2>
          <p>{{ s.distanciaKm }} km · {{ s.region }}</p><p>{{ s.descripcion }}</p>
          <a [routerLink]="['/senderos', s.id]">Ver detalle</a>
          <button type="button" (click)="favoritos.alternar(s.id)">
            {{ favoritos.contiene(s.id) ? 'Quitar favorito' : 'Añadir favorito' }}
          </button>
        </article>
      }
    </div>
  `
})
export class ListaSenderos {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  readonly orden = input<'nombre' | 'distancia'>('nombre');
  protected readonly ordenActual = computed(() => this.route.snapshot.queryParamMap.get('orden') ?? 'nombre');
  protected readonly visibles = computed(() => {
    const lista = [...this.catalogo.senderos()];
    return this.orden() === 'distancia' || this.ordenActual() === 'distancia'
      ? lista.sort((a, b) => a.distanciaKm - b.distanciaKm)
      : lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
  });
  private readonly router = inject(Router);
  protected cambiarOrden(valor: string): void {
    void this.router.navigate(['/senderos'], {
      queryParams: { orden: valor },
      queryParamsHandling: 'merge'
    });
  }
}
