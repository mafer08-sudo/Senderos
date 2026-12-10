import { Component, signal } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h2>Opiniones de caminantes</h2>
    @for (op of opiniones(); track op.autor) {
      <article class="tarjeta"><strong>{{ op.autor }}</strong><p>{{ op.comentario }}</p><span>{{ op.estrellas }} / 5 estrellas</span></article>
    }
    @empty { <p>Aún no hay opiniones.</p> }
  `
})
export default class Opiniones {
  protected readonly opiniones = signal([
    { autor: 'Camila', comentario: 'Un recorrido precioso. Lleva agua suficiente.', estrellas: 5 },
    { autor: 'Andrés', comentario: 'Buena señalización y vistas increíbles.', estrellas: 4 }
  ]);
}
