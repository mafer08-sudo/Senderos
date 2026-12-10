import { Component, input } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h2>Galería del sendero {{ id() }}</h2>
    <div class="rejilla">
      <figure class="tarjeta"><div class="foto">⛰️</div><figcaption>Montañas del recorrido</figcaption></figure>
      <figure class="tarjeta"><div class="foto">🌲</div><figcaption>Bosque de montaña</figcaption></figure>
      <figure class="tarjeta"><div class="foto">💧</div><figcaption>Agua y paisaje natural</figcaption></figure>
    </div>
  `
})
export default class Fotos {
  readonly id = input<string>('');
}
