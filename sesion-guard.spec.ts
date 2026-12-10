import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { sesionGuard } from './sesion-guard';
import { Sesion } from '../servicios/sesion';

describe('sesionGuard', () => {
  it('redirige al login cuando no hay sesión', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([{path:'admin', canActivate:[sesionGuard], children:[]}]), Sesion] });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/admin');
    expect(router.url).toContain('/login');
  });
});
