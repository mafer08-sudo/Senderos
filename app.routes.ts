import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { ResumenSendero } from './paginas/detalle-sendero/resumen';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { MisFavoritos } from './paginas/favoritos/favoritos';
import { Login } from './paginas/login/login';
import { Admin } from './paginas/admin/admin';
import { Mapa3d } from './paginas/mapa-3d/mapa-3d';
import { Contacto } from './paginas/contacto/contacto';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { sesionGuard } from './guardas/sesion-guard';
import { betaGuard } from './guardas/beta-guard';
import { cambiosGuard } from './guardas/con-cambios';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | Senderos' },
  { path: 'senderos', component: ListaSenderos, title: 'Senderos' },
  {
    path: 'senderos/:id',
    component: DetalleSendero,
    title: 'Detalle del sendero',
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'resumen' },
      { path: 'resumen', component: ResumenSendero, title: 'Resumen' },
      { path: 'opiniones', loadComponent: () => import('./paginas/detalle-sendero/opiniones').then(m => m.default), title: 'Opiniones' },
      { path: 'fotos', loadComponent: () => import('./paginas/detalle-sendero/fotos').then(m => m.default), title: 'Fotos' },
      { path: 'planear', loadComponent: () => import('./paginas/detalle-sendero/planear').then(m => m.default), canDeactivate: [cambiosGuard], title: 'Planear salida' }
    ]
  },
  { path: 'favoritos', component: MisFavoritos, title: 'Mis favoritos' },
  { path: 'login', component: Login, title: 'Acceso para guías' },
  { path: 'admin', component: Admin, canActivate: [sesionGuard], title: 'Panel de guías' },
  { path: 'guia', component: GuiaSeguridad, title: 'Guía de seguridad' },
  { path: 'ayuda', redirectTo: 'guia', pathMatch: 'full' },
  { path: 'contacto', component: Contacto, canDeactivate: [cambiosGuard], title: 'Contacto' },
  { path: 'mapa-3d', component: Mapa3d, canMatch: [betaGuard], title: 'Mapa beta 3D' },
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' }
];
