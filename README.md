# Senderos · Angular 22

Proyecto guiado del taller **Rutas en Angular 22**. Incluye la evolución de los 11 niveles en una única aplicación integrada.

## Requisitos indicados por la guía

- Node.js `^22.22.3`, `^24.15.0` o `^26.0.0`
- Angular CLI 22.x
- TypeScript `>=6.0.0 <6.1.0`
- Git

Comprueba el entorno:

```bash
node --version
npm --version
ng version
git --version
```

## Instalación y ejecución

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

## Pruebas y compilación

```bash
npm test
npm run build
```

La salida de producción se genera en `dist/senderos/browser/`.

## Rutas para comprobar

| URL | Resultado esperado |
|---|---|
| `/` | Portada con senderos, refugios y mochila |
| `/senderos` | Lista con filtro y orden |
| `/senderos?orden=distancia` | Lista ordenada por distancia |
| `/senderos/canon-viento` | Detalle y pestaña Resumen |
| `/senderos/laguna-condor/fotos` | Galería cargada de forma diferida |
| `/senderos/canon-viento/planear` | Formulario de planificación |
| `/favoritos` | Senderos guardados |
| `/guia` | Guía de seguridad |
| `/ayuda` | Redirección a `/guia` |
| `/admin` | Redirección al login si no hay sesión |
| `/contacto` | Formulario de contacto |
| `/mapa-3d` | Ruta beta controlada por `canMatch` |
| `/cualquier-cosa` | Página 404 propia de la aplicación |

## Correspondencia con los niveles

1. Proyecto Angular, arranque, título con signal y pie del club.
2. Modelos `Sendero`, `Opinion` y `Refugio`, datos tipados.
3. Componente reutilizable `TarjetaRefugio`, input/output y control flow.
4. Servicios de favoritos, catálogo y mochila con signals e inyección.
5. Rutas principales, menú, guía, redirección y 404.
6. Parámetro `senderos/:id`, filtros y orden en query params.
7. Rutas hijas y carga diferida de opiniones, fotos y planear.
8. `sesionGuard`, login de regreso y `betaGuard` con `canMatch`.
9. `httpResource` para refugios, estados de carga/error y JSON público.
10. Formularios de contacto/planear y guard reutilizable `canDeactivate`.
11. Pruebas, build de producción y respaldo SPA para despliegue.

## Nota importante para la entrega

Este ZIP contiene el código fuente preparado, pero debe instalarse y ejecutarse en el computador donde se entregará. No se deben presentar capturas simuladas: toma las evidencias reales después de ejecutar `npm install`, `npm test`, `npm run build` y `npm start`. Revisa cualquier incompatibilidad que reporte la versión instalada de Angular 22 antes de entregar.
