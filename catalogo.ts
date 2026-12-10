import { Service, computed, signal } from '@angular/core';
import { SENDEROS } from '../datos/senderos';
import { Dificultad } from '../modelos/sendero';

@Service()
export class Catalogo {
  private readonly filtro = signal<Dificultad | 'todas'>('todas');
  readonly dificultad = this.filtro.asReadonly();
  readonly senderos = computed(() => this.filtro() === 'todas'
    ? SENDEROS
    : SENDEROS.filter(s => s.dificultad === this.filtro()));
  filtrar(valor: Dificultad | 'todas'): void { this.filtro.set(valor); }
}
