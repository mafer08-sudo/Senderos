import { CanDeactivateFn } from '@angular/router';

export interface ConCambios {
  tieneCambios(): boolean;
}

export const cambiosGuard: CanDeactivateFn<ConCambios> = componente => {
  return !componente.tieneCambios() || window.confirm('Tienes cambios sin guardar. ¿Deseas salir?');
};
