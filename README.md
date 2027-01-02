# sebastiandev-web

Sitio público de Sebastian Jimenez (`https://sebastiandev.pro`): portafolio y página de
captación de clientes. Construido con [Astro](https://astro.build) en modo de salida estática.

## Requisitos

- Node.js 22 LTS (el motor instalado debe cumplir `>=22.23.4`, exigido por Astro 7).
- npm.

## Instalación

```bash
npm install
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Compila el sitio estático en `dist/`. |
| `npm run preview` | Sirve `dist/` localmente para revisar el resultado de `build`. |
| `npm run check` | Verifica tipos y errores de Astro (`astro check`). |

## Variables de entorno

Copia `.env.example` a `.env` si quieres sobreescribir algún valor; el sitio funciona sin él.

| Variable | Qué hace | Por defecto |
|---|---|---|
| `PUBLIC_CONTACT_EMAIL` | Correo mostrado en "Contacto", el enlace `mailto:` y el JSON-LD. | El correo real del usuario, fijado en `src/data/site.ts`. |

## Estructura

```
src/
  pages/       Rutas del sitio (una página por archivo).
  layouts/     Estructura HTML compartida entre páginas (FASE 1).
  components/  Componentes de cada sección (FASE 1).
  styles/      Tokens de diseño y CSS por componente (FASE 1).
  scripts/     JavaScript nativo del cliente (FASE 1).
public/        Archivos estáticos servidos tal cual (favicon, etc.).
template-ux/   Diseño de referencia aprobado. Solo lectura, nunca se despliega.
docs/          Documentación del proyecto (integraciones, SEO, despliegue, panel).
specs/         Desglose SDD de cada tarea, por dominio.
```

`plan-implementacion.md` y `project-map.md` (en la raíz) llevan el plan completo por fases y el
estado de cada tarea.

## Despliegue

Pendiente de la FASE 6 (`MODULOS.md` → módulo `despliegue`). Se documentará en `DEPLOY.md` una
vez definido el mecanismo de publicación en Hostinger.
