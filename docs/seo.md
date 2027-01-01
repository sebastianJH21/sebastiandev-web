# Estrategia SEO — sebastiandev.pro

FASE 4. Redactado antes de tocar código, según `CLAUDE.md`. Fuentes verificadas: documentación
vigente de Google Search Central (links al final). **No se inventan volúmenes de búsqueda**: no
tengo acceso a Google Keyword Planner ni a ninguna herramienta de datos reales, así que todo lo
que sigue está basado en intención de búsqueda lógica (qué escribiría alguien que necesita este
servicio) y en los servicios/tecnologías reales ya publicados en el sitio
(`src/data/services.ts`, `About.astro`), no en palabras inventadas.

## Qué dice Google (resumen verificado)

- La guía de inicio de SEO de Google (reescrita en 2024) ya no cubre datos estructurados a fondo:
  esa guía vive aparte, en las páginas de "Introduction to structured data markup".
- Google advierte explícitamente: no agregues datos estructurados sobre información que no sea
  visible para el usuario en la página, aunque sea correcta.
- Para validar marcado: la Rich Results Test y la herramienta de inspección de URLs (Search
  Console) son las vías oficiales recomendadas por Google.
- Sobre `ProfessionalService`: en schema.org hereda de `LocalBusiness` (que hereda de
  `Organization`); no define propiedades propias. Su beneficio real en resultados enriquecidos es
  para negocios con ubicación física/reseñas — no hay confirmación de Google de un beneficio de
  posicionamiento específico para un freelancer remoto. Se usa igual porque lo pide la spec del
  proyecto y es correcto semánticamente, pero no se promete que genere un resultado enriquecido.
- Sobre canónicas: Google aclaró (actualización de marzo 2026) que la canonicalización ocurre
  antes y después del renderizado, así que la URL canónica debe ser inequívoca.
- No encontré en la documentación oficial un número fijo de caracteres para `title` o
  `meta description`: Google puede reescribir el título mostrado y arma el snippet con varias
  fuentes, no solo la meta description. Se usa como convención práctica (no como regla de Google)
  mantener el título natural y la descripción ~150-160 caracteres, sin forzar el conteo.

## Público objetivo

Negocios y profesionales independientes en Colombia y, en segundo lugar, el resto de
Latinoamérica hispanohablante, que necesitan un sitio web, una aplicación a medida o ayuda con su
infraestructura/servidor, y buscan a alguien que se involucre del problema a la solución (no solo
"me entregan código"). No es un público masivo de consumo: son quienes toman la decisión de
contratar un desarrollo (dueños de negocio, gerentes, u otros desarrolladores/agencias que
subcontratan).

## Intención de búsqueda

Principalmente **transaccional/comercial** (buscan contratar), con una porción **informacional**
(buscan entender una tecnología o comparar opciones antes de decidir, p. ej. "WordPress vs a
medida"). El sitio hoy es de una sola página (`src/pages/index.astro`); todavía no tiene páginas
de servicio ni casos de estudio propios — por eso toda palabra clave de intención transaccional
apunta hoy al inicio, y a futuro apuntaría a su página de servicio dedicada (lista propuesta más
abajo, pendiente de tu aprobación).

## Palabras clave — principales (transaccionales, por servicio real)

| Palabra clave | Intención | Página que la ataca hoy | Página futura propuesta |
|---|---|---|---|
| desarrollador web freelance Colombia | transaccional | Inicio | — |
| desarrollo de software a medida | transaccional | Inicio | `/servicios/aplicaciones-a-medida` |
| desarrollo de aplicaciones web a medida | transaccional | Inicio | `/servicios/aplicaciones-a-medida` |
| diseño y desarrollo de páginas web | transaccional | Inicio | `/servicios/sitios-web` |
| administración de servidores / despliegue de aplicaciones | transaccional | Inicio | `/servicios/infraestructura` |

Tiendas en línea / e-commerce queda **fuera de alcance por ahora** (retirado, msg. 493): no se
ofrece como servicio hasta tener un caso real con pagos integrados; se añade esta palabra clave y
su página cuando eso ocurra.

## Palabras clave — secundarias (informacionales / long-tail, por tecnología real)

| Palabra clave | Intención | Página que la ataca hoy | Página futura propuesta |
|---|---|---|---|
| desarrollador Laravel / Django freelance | informacional-transaccional | Inicio (sección "Sobre mí") | `/servicios/aplicaciones-a-medida` |
| migrar WordPress a desarrollo a medida | informacional | — (no hay contenido hoy) | posible artículo de blog, no página de servicio |
| cuánto cuesta una página web en Colombia | informacional | — | posible artículo de blog |
| panel administrativo para negocio | transaccional | Inicio | `/servicios/aplicaciones-a-medida` |
| configurar servidor Linux/Nginx para aplicación web | informacional | — | posible artículo de blog |

Las filas sin página futura propuesta son candidatas a la sección de blog/recursos que pide
`CLAUDE.md` (FASE 4), pero **no se crea ningún artículo todavía** — la instrucción es esperar
contenido real tuyo, no rellenar con texto genérico.

## Páginas de servicio propuestas (NO crear todavía — pendiente tu aprobación)

Una por cada servicio ya publicado en `src/data/services.ts`, para no inventar oferta nueva:

1. `/servicios/sitios-web` — Experiencias web (sitios corporativos y landing pages).
2. `/servicios/aplicaciones-a-medida` — Aplicaciones a medida (plataformas, paneles, sistemas internos).
3. `/servicios/infraestructura` — Infraestructura y despliegue.

Cada una con su propio `h1`, texto original (no un refrito de la landing), preguntas frecuentes
reales si las hay, y llamada a la acción hacia `#contacto`.

## Páginas de casos de estudio propuestas (NO crear todavía — pendiente tu aprobación)

Basado en `src/data/projects.ts` (FASE 2), con la regla ya vigente de esa fase:

1. **AgenderCMS** — único candidato real a caso de estudio con detalle (problema/solución/
   resultado), y solo cuando esté publicado y tengas el enlace real; hasta entonces, sin página
   propia (quedaría vacía o especulativa).
2. **Dashboard de visitas** y **Plataforma de gestión de tickets y tareas** — son proyectos de la
   empresa donde trabajas; por la regla ya acordada en FASE 2, no se publican con detalle ni
   enlace. **No propongo página de caso de estudio para estos dos**, solo la tarjeta con imagen que
   ya está prevista en el inicio.

## Verificación pendiente (no se puede cerrar sin ti)

- Verificación en Google Search Console y Bing Webmaster Tools: necesita que el sitio esté
  publicado primero (FASE 6) y una etiqueta o archivo de verificación que solo tú puedes confirmar
  en el panel de cada herramienta.
- Analítica respetuosa con privacidad (Plausible/Umami): no se activa nada hasta que la apruebes.

## Fuentes

- [Introduction to structured data markup in Google Search](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [SEO Starter Guide (Google Search Central)](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [ProfessionalService (schema.org)](https://schema.org/ProfessionalService)
- [Influencing your title links in search results](https://developers.google.com/search/docs/appearance/title-link)
- [Profile page (ProfilePage) structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
