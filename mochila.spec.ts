import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  let mochila: Mochila;
  beforeEach(() => { mochila = TestBed.inject(Mochila); });
  it('agregar incorpora un objeto', () => {
    const antes = mochila.lista().length;
    mochila.agregar('Botiquín');
    expect(mochila.lista().length).toBe(antes + 1);
  });
  it('marcar reduce los objetos pendientes', () => {
    mochila.agregar('Silbato');
    const antes = mochila.faltan();
    mochila.marcar('Silbato');
    expect(mochila.faltan()).toBe(antes - 1);
  });
});
