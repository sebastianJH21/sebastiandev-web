# Preparación para el panel (`panel.sebastiandev.pro`)

> Este documento es solo preparación. **Este repositorio no contiene ni contendrá código del
> panel.** El panel es una aplicación aparte (React + Vite), en otro repositorio, que aún no
> existe. Aquí se deja documentado cómo se conectará con este sitio y con la API cuando llegue
> el momento de construirlo.

## Arquitectura de los tres dominios

| Pieza | Dominio | Repositorio |
|---|---|---|
| Sitio público (este repositorio) | `sebastiandev.pro` | `sebastiandev-web` |
| API | `api.sebastiandev.pro` | `api-sebastian-dev` |
| Panel (futuro) | `panel.sebastiandev.pro` | por crear |

Los tres comparten el dominio raíz `sebastiandev.pro`, lo que permite compartir cookies entre
ellos (ver abajo) sin necesidad de un inicio de sesión único complejo.

## Cookies compartidas del dominio `.sebastiandev.pro`

Hoy ningún sitio usa cookies de sesión (este sitio es estático, sin autenticación). Cuando el
panel exista y necesite sesión, la recomendación (no una decisión ya tomada — le corresponde a la
sesión que construya el panel y la API) es:

- Cookie de sesión emitida por la API, con `Domain=.sebastiandev.pro` (el punto inicial la hace
  válida para cualquier subdominio), `HttpOnly`, `Secure` y `SameSite=Lax`.
- Este sitio público (`sebastiandev.pro`) no necesita leer esa cookie: es de solo lectura y no
  tiene zona privada. Si en el futuro se agrega una vista autenticada aquí (no está pedida hoy),
  la cookie ya sería válida sin cambios en la API.
- El panel (`panel.sebastiandev.pro`) la envía automáticamente en cada petición a
  `api.sebastiandev.pro` por estar incluida en el mismo dominio raíz, siempre que la petición use
  `credentials: 'include'`.

## CORS

La API (`api.sebastiandev.pro`, otro repositorio) tendría que permitir el origen del panel además
del de este sitio:

- Hoy: `Access-Control-Allow-Origin: https://sebastiandev.pro` (para `/v1/contacto`, FASE 5).
- Cuando exista el panel: añadir `https://panel.sebastiandev.pro` a la lista de orígenes
  permitidos, y `Access-Control-Allow-Credentials: true` si el panel envía la cookie de sesión.
- Este cambio se hace en el repositorio de la API, no aquí. Queda anotado para cuando se
  especifique el contrato del panel en ese repositorio.

## Qué datos de este sitio saldrían hacia la API / el panel

**Ninguno hoy.** Este sitio es estático y de solo lectura: no tiene base de datos propia ni
backend. Los únicos datos que "salen" de este sitio son los que el visitante envía por el
formulario de contacto (FASE 5), que van directo a la API, no al panel.

Si en el futuro el panel necesita mostrar algo que hoy vive en `src/data/*.ts` (por ejemplo,
métricas de qué servicios se ven más), la API tendría que ofrecer un endpoint nuevo para eso —
este sitio no expondría sus archivos de datos directamente al panel.

## Los datos de la FASE 2 ya están listos para ese cambio

`src/data/process.ts`, `projects.ts`, `service-pages.ts`, `services.ts` y `site.ts` exportan
constantes tipadas por nombre (`pasosProceso`, `proyectos`, `servicePages`, `servicios`, `site`,
etc.). Los componentes importan esas constantes por nombre; ninguno conoce si el valor viene de
un archivo local o de una llamada a la API. Por eso, el día que el panel permita editar estos
datos y la API los sirva, sustituir el contenido de un archivo de datos por un `fetch` a la API
(por ejemplo dentro de `getStaticPaths`/`Astro.props` en tiempo de compilación, ya que el sitio es
estático) no requeriría tocar ningún componente — solo el archivo de datos correspondiente.
