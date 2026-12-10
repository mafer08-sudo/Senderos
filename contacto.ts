import { Component, signal } from '@angular/core';
import { ConCambios } from '../../guardas/con-cambios';

@Component({
  standalone: true,
  template: `
    <h1>Contacto del club</h1>
    <form (submit)="enviar($event)">
      <label>Nombre <input required minlength="2" [value]="nombre()" (input)="nombre.set($any($event.target).value)"></label>
      @if (enviado() && nombre().trim().length < 2) { <small role="alert">Escribe tu nombre.</small> }
      <label>Correo electrónico <input type="email" required [value]="correo()" (input)="correo.set($any($event.target).value)"></label>
      @if (enviado() && !correoValido()) { <small role="alert">Escribe un correo válido.</small> }
      <label>Mensaje <textarea required minlength="20" maxlength="500" [value]="mensaje()" (input)="mensaje.set($any($event.target).value)"></textarea></label>
      @if (enviado() && (mensaje().length < 20 || mensaje().length > 500)) { <small role="alert">El mensaje debe tener entre 20 y 500 caracteres.</small> }
      <button type="submit">Enviar mensaje</button>
    </form>
    @if (exito()) { <p role="status">¡Gracias! Tu mensaje fue registrado.</p> }
  `
})
export class Contacto implements ConCambios {
  protected readonly nombre = signal('');
  protected readonly correo = signal('');
  protected readonly mensaje = signal('');
  protected readonly enviado = signal(false);
  protected readonly exito = signal(false);
  private readonly cambios = signal(false);
  protected correoValido(): boolean { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.correo()); }
  protected enviar(event: Event): void {
    event.preventDefault();
    this.enviado.set(true);
    const valido = this.nombre().trim().length >= 2 && this.correoValido()
      && this.mensaje().length >= 20 && this.mensaje().length <= 500;
    this.exito.set(valido);
    if (valido) this.cambios.set(false);
  }
  tieneCambios(): boolean { return this.cambios(); }
}
