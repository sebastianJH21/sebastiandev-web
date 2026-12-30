# MODULOS.md — sebastiandev-web

Cada módulo es un dominio de trabajo con su propia rama. Se crean desde `develop` y se fusionan en `develop` mediante PR con "Create a merge commit", solo cuando yo lo confirme. `main` es producción y solo la fusiono yo.

| Módulo | Rama | Fase | Alcance |
|---|---|---|---|
| base | `modulo/base` | 0 | Astro en la raíz, estructura, scripts, README, `plan-implementacion.md`, `project-map.md`, copia de la documentación de la API |
| migracion | `modulo/migracion` | 1 | Componentes, CSS por componente, tokens, scripts nativos y paridad visual con `template-ux` |
| contenido | `modulo/contenido` | 2 | Archivos de datos, correo y redes reales, proyectos y estados vacíos |
| mejoras-diseno | `modulo/mejoras-diseno` | 3 | Fuentes locales, ruido ligero, accesibilidad, navegación, tarjetas de proyecto, rendimiento y móvil |
| seo | `modulo/seo` | 4 | Estrategia en `docs/seo.md`, metadatos, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, páginas de servicio y de casos, estructura de blog, Core Web Vitals, privacidad y verificación en buscadores |
| contacto-api | `modulo/contacto-api` | 5 | Formulario funcionando con envío al correo (cliente en este repo; endpoint `/v1/contacto` y SMTP en la API, con `CONTACT_TO_EMAIL` en su entorno) |
| despliegue | `modulo/despliegue` | 6 | `DEPLOY.md`, `.htaccess`, cabeceras, redirecciones y despliegue en Hostinger |
| calidad | `modulo/calidad` | 7 | Comprobaciones, Lighthouse, axe, auditoría de dependencias e informe final |
| panel-prep | `modulo/panel-prep` | 8 | `docs/panel.md` y datos preparados para consumir la API (sin código del panel) |

## Reglas

- Una rama por módulo; no mezclar módulos en la misma rama.
- Al terminar un módulo: pruebas y verificaciones en verde, `project-map.md` actualizado, informe por punto y esperar mi confirmación antes de fusionar en `develop`.
- Orden recomendado: base → migracion → contenido → mejoras-diseno → seo → contacto-api → despliegue → calidad → panel-prep.
- `contacto-api` queda bloqueado hasta que el endpoint exista y esté desplegado en la API (se avisa en la sesión de la API, no aquí). El destino de los mensajes se define con `CONTACT_TO_EMAIL` en el entorno de la API, nunca en este repositorio.
- `seo` es un módulo prioritario: las páginas de servicio y de casos se crean solo tras aprobar la lista propuesta en `docs/seo.md`.
- Los cambios en otro repositorio (API o panel) no se hacen desde este proyecto.
