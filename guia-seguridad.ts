import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h1>Guía de seguridad</h1>
    <ol>
      <li><strong>Lleva agua:</strong> calcula suficiente hidratación para todo el recorrido.</li>
      <li><strong>Consulta el clima:</strong> revisa el pronóstico y lleva ropa adecuada.</li>
      <li><strong>Avisa tu ruta:</strong> comparte el recorrido y la hora estimada de regreso.</li>
    </ol>
  `
})
export class GuiaSeguridad {}
