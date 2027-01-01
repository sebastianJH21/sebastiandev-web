# Proyecto: sebastiandev-web

## Rol del agente:
Desarrollador web front-end con 12 años de experiencia, especializado en sitios estáticos rápidos, accesibles y optimizados para SEO.

---

## Objetivo general:

Crear con **Astro** el sitio público de Sebastian Jimenez (https://sebastiandev.pro): portafolio y página de captación de clientes (tráfico, SEO y contacto), basado en el diseño ya aprobado que está en `template-ux/index.html` (HTML, CSS y JS nativo en un solo archivo).

El sitio debe:

- Conservar el diseño de `template-ux` (identidad visual, animaciones, tono) y mejorarlo en los puntos indicados en la FASE 3.
- Estar separado en componentes mantenibles.
- Consumir la API propia (`https://api.sebastiandev.pro`) para el formulario de contacto y, más adelante, datos dinámicos.
- Dejar el camino preparado para el panel futuro (`panel.sebastiandev.pro`, otra aplicación y otro repositorio), sin mezclar código con él.

---

## Arquitectura general:

Tres piezas independientes, cada una en su repositorio y su propio despliegue en Hostinger:

| Pieza | Dominio | Repositorio | Tecnología |
|---|---|---|---|
| Sitio público (este proyecto) | `sebastiandev.pro` | `sebastiandev-web` | Astro (salida estática) |
| API | `api.sebastiandev.pro` | `api-sebastian-dev` (carpeta `C:\Desarrollo\api-sebastian-dev`) | Node.js + Express |
| Panel (futuro) | `panel.sebastiandev.pro` | por crear | React + Vite |

- La API es el contrato único entre piezas. Este proyecto solo habla con `/v1/...`.
- Documentación para consumir la API: `C:\Desarrollo\api-sebastian-dev\docs\INTEGRACION-AGENTES.md` y `docs\API.md` (pide permiso de lectura si hace falta). Cópiala a `docs/integraciones/api.md` en este repositorio antes de usarla y no asumas nada que no esté en ella.
- Si el sitio necesita un endpoint nuevo en la API (por ejemplo el de contacto), NO lo implementes aquí ni toques el otro repositorio: déjalo especificado en `docs/integraciones/pendiente-api.md` y avísame para lanzar el trabajo en la sesión de la API.

---

## Consideraciones generales:

Estas reglas aplican SIEMPRE a todas las fases:

- Priorizar sencillez y mantenibilidad. Lo más simple que funcione.
- Paridad visual primero: migrar sin cambiar el diseño antes de mejorarlo.
- Semántica HTML5 correcta (un solo `h1`, jerarquía de títulos, landmarks, listas reales).
- Accesibilidad: foco visible, contraste AA, navegación por teclado, `aria` solo donde haga falta, respeto de `prefers-reduced-motion`.
- Responsive real: sin desbordes a 360, 390, 768 y 1280 px.
- Rendimiento: sin JavaScript innecesario en el cliente (islas solo donde haga falta), imágenes optimizadas, fuentes alojadas en el sitio.
- Seguridad: nada de claves ni secretos en el repositorio ni en el código del cliente. Todo dato externo se trata como no confiable.
- Todos los textos visibles en español.
- No romper lo hecho en fases anteriores.
- Reutilizar componentes antes de crear nuevos.
- Toda tarjeta que lleva a otra página es clicable en su totalidad y tiene indicador visible, en un solo componente reutilizable (ver `src/components/ServiceCard.astro`).
- Las páginas de servicio y las tarjetas de servicio del inicio hablan como un profesional senior orientado a resultados y a los problemas que resuelve para el cliente, nunca como una lista de herramientas: nombres de tecnología solo donde aporten al cliente, como mucho una frase corta, nunca en viñetas, y sin jerga operativa (Systemd, Composer, PHP-FPM, Bootstrap, etc.).

---

## Stack de tecnología:

- Astro (última versión estable; verifica la versión vigente y la compatibilidad con Node 22 antes de instalar), salida estática (`output: 'static'`).
- HTML5, CSS3 nativo (sin Tailwind ni librerías de estilos).
- JavaScript nativo en el cliente, sin frameworks. Si una isla realmente lo necesita, pregúntame antes de añadir React u otra librería.
- Node.js 22 LTS para compilar.
- Gestor de paquetes: npm.
- Sin dependencias nuevas sin justificarlas por escrito en el plan.

---

## Preferencias de código:

- Usa siempre `let` o `const`, nunca `var`.
- No uses `alert`, `confirm` ni `prompt`: todo el feedback es visual en el DOM, con el mismo estilo del sitio.
- No uses `innerHTML`: crea nodos con `document.createElement` y `appendChild` / `textContent`.
- Previene el comportamiento por defecto en eventos `submit` y `click` cuando corresponda.
- CSS separado por componente o sección, sin mezclar estilos entre componentes. Variables globales (colores, tipografía, espaciados) en un único archivo de tokens.
- Unidades en `rem` con base de 10px (`html { font-size: 62.5% }`), conservando el aspecto original medido.
- Código legible y autoexplicativo, comentarios mínimos y solo para el porqué.
- Si dudas, revisa las especificaciones del proyecto; si no está resuelto, pregunta.

---

## Funcionalidades y fases:

### FASE 0: Cimientos
- Inicializar Astro en la raíz del repositorio (no dentro de una subcarpeta), con `package.json` en la raíz.
- Estructura: `src/pages`, `src/layouts`, `src/components`, `src/styles`, `src/scripts`, `public/`, `docs/`, `specs/`.
- `template-ux/` se conserva intacta como referencia visual; nunca se despliega.
- `.gitignore` revisado, README con instalación, comandos y despliegue.
- Scripts: `dev`, `build`, `preview`, `check`.
- Rutas y estructura de ramas según `MODULOS.md`.
- Crear `plan-implementacion.md`, `project-map.md` y `docs/integraciones/api.md`.

### FASE 1: Migración con paridad visual
- Dividir `template-ux/index.html` en componentes: cabecera/navegación, Hero, Sobre mí, Servicios, Proyectos, Proceso, Contacto, pie.
- Extraer el CSS a archivos por componente más `tokens.css` y `global.css`; extraer el JS a módulos en `src/scripts/` (animaciones de aparición, efecto de puntero, desplazamiento suave, formulario).
- Conservar todas las animaciones y la comprobación de `prefers-reduced-motion` y puntero fino.
- Verificar paridad: mismas medidas, colores y tipografías en 390 y 1280 px (comparación por medidas con `getBoundingClientRect` y estilos computados, sin imágenes).

### FASE 2: Datos y contenido
- Centralizar el contenido (servicios, proyectos, proceso, textos) en archivos de datos (`src/data/*.ts` o JSON) para editarlo sin tocar los componentes.
- Sustituir los marcadores `TU_CORREO@DOMINIO.COM` por el correo real que me pedirás, y añadir enlaces reales a LinkedIn, GitHub y otras redes si los facilito.
- Proyectos: enlaces y capturas solo cuando yo los autorice y los entregue.
- Estado vacío agradable si una sección no tiene datos.

### FASE 3: Mejoras del diseño
Mejoras acordadas sobre `template-ux` (cada una con su prueba de medición antes y después):
1. **Formulario de contacto real**: sustituir el `mailto:` por envío a la API (la implementación completa es la FASE 5; aquí solo se prepara el diseño de los estados de enviando, éxito y error).
2. **Fuentes alojadas en el sitio** (Manrope y DM Mono) en lugar de Google Fonts: mejor velocidad y privacidad, `font-display: swap`, precarga de la fuente principal.
3. **Fondo de ruido ligero**: revisar la textura SVG incrustada en `body::before` y reemplazarla por una opción liviana sin perder el aspecto.
4. **Accesibilidad**: enlace "Saltar al contenido", foco visible coherente, contraste AA en texto atenuado (`--muted`, `--subtle`), etiquetas y mensajes de error asociados a los campos, objetivos táctiles de al menos 44 px.
5. **Navegación**: estado activo de la sección visible, menú móvil accesible (teclado, `aria-expanded`, cierre con Escape).
6. **Proyectos**: tarjetas con enlace, etiqueta de tecnologías y espacio para imagen optimizada; sin inventar datos.
7. **Rendimiento**: imágenes en formatos modernos con dimensiones explícitas, carga diferida fuera de pantalla, sin JavaScript que bloquee el render.
8. **Móvil**: revisar a 360 y 390 px que no haya desbordes ni elementos que se pisen.

Antes de implementar, lista aquí el estado actual medido de cada punto y confirma conmigo cualquier cambio que altere la apariencia más allá de lo descrito.

### FASE 4: SEO (objetivo: ganar visitas orgánicas gratuitas)
El SEO es un objetivo central del sitio, no un detalle final. Antes de escribir código, investiga con fuentes actuales (documentación de Google Search Central, no mitos) y deja en `docs/seo.md` la estrategia: público objetivo, intención de búsqueda, palabras clave principales y secundarias (en español, con ubicación Colombia/Latinoamérica si aplica) y qué página ataca cada una. No inventes volúmenes de búsqueda: si no puedes verificarlos, dilo.

Técnico (todo medible en la compilación):
- Un `title` y una `meta description` únicos por página, con la palabra clave principal y escritos para hacer clic.
- URL canónica, `lang="es"`, `hreflang` si existe más de un idioma, URLs limpias en minúsculas y sin parámetros.
- Open Graph y Twitter Card con imagen propia (1200×630).
- Datos estructurados JSON-LD válidos: `Person`, `ProfessionalService`, `WebSite` y `BreadcrumbList` donde corresponda, y `FAQPage` solo si hay preguntas frecuentes reales visibles en la página. Validarlos.
- `sitemap.xml` y `robots.txt` generados en la compilación (permitir el rastreo, referenciar el sitemap).
- Página 404 propia y redirecciones 301 de `www` y de http a https (se aplican en la FASE 6).
- Core Web Vitals en verde: LCP, CLS e INP medidos con Lighthouse en móvil.
- HTML semántico, un solo `h1` por página con la palabra clave principal, jerarquía de `h2`/`h3` coherente, enlaces internos con texto descriptivo, `alt` descriptivo en las imágenes con significado.
- Favicon, iconos y manifiesto.

Contenido y arquitectura (lo que realmente posiciona):
- Páginas de servicio propias, una por servicio principal (por ejemplo desarrollo de aplicaciones a medida, sitios web, tiendas en línea, infraestructura), cada una con su `h1`, texto útil y original, preguntas frecuentes y llamada a la acción. Proponer la lista en `docs/seo.md` y esperar mi aprobación antes de crearlas.
- Páginas de casos de estudio (proyectos) con problema, solución y resultado, solo con información que yo autorice publicar.
- Sección de blog o recursos preparada (estructura, listado, categorías y feed RSS), con el primer artículo solo si yo entrego el contenido. No generar artículos de relleno.
- Enlazado interno claro entre inicio, servicios, casos y contacto.
- Todo el texto en español natural, sin repetir palabras clave de forma forzada.

Medición y puesta en marcha (sin enviar datos a terceros sin mi permiso):
- Preparar la verificación en Google Search Console y Bing Webmaster Tools (etiqueta o archivo de verificación) y documentar los pasos que debo hacer yo, incluyendo el envío del sitemap.
- Si se usa analítica, solo una opción respetuosa con la privacidad y sin cookies (por ejemplo Plausible o Umami autoalojado) y solo si yo lo apruebo; incluir aviso de privacidad.
- Página de política de privacidad.
- Checklist final de SEO con cada punto verificado o marcado como "no verificado".

### FASE 5: Formulario de contacto funcionando (mensajes al correo)
Objetivo: que el formulario envíe de verdad los mensajes a un correo mío. Un sitio estático no puede enviar correos por sí solo, así que el envío lo hace la API propia (`api.sebastiandev.pro`), que ya está desplegada en Hostinger.

Parte de este proyecto (sitio):
- Cliente pequeño en `src/scripts/` que llame a `POST {PUBLIC_API_URL}/v1/contacto` (la URL base sale de `PUBLIC_API_URL`, por defecto `https://api.sebastiandev.pro`; `.env.example` en español).
- Campos: nombre, correo, mensaje, y opcionalmente servicio de interés; más un campo trampa oculto anti-spam.
- Validación en el cliente (la autoritativa es la del servidor), estados de enviando / éxito / error visibles en el DOM, sin `alert`, con foco y `aria-live` para lectores de pantalla.
- Tiempo de espera, manejo de 4xx/5xx y del límite de peticiones (429) con mensajes claros en español. Nunca mostrar detalles técnicos al visitante.
- Nunca incluir claves, tokens ni el correo de destino en el código del cliente.

Parte de la API (otro repositorio; NO la implementes aquí):
- Documenta en `docs/integraciones/pendiente-api.md` el contrato que el sitio necesita y entrégamelo para lanzar el trabajo en la sesión de la API:
  - `POST /v1/contacto` con validación estricta (longitudes, formato de correo, sin saltos de línea en cabeceras para evitar inyección de correo), límite de peticiones por IP, campo trampa, CORS solo para `https://sebastiandev.pro`, respuestas de error en español con el formato `{"error":{"codigo","mensaje"}}`.
  - Envío por SMTP (nodemailer). Variables de entorno en el servidor, nunca en el repositorio: `CONTACT_TO_EMAIL` (correo donde recibo los mensajes; por ahora uno personal, cambiable sin tocar código), `CONTACT_FROM_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`. Si falta alguna, el endpoint responde con un error controlado y no filtra la configuración.
  - El correo recibido debe llevar el nombre y el correo del visitante en `Reply-To`, asunto claro y el mensaje como texto plano escapado.
  - Pruebas con el SMTP simulado y verificación real solo con mi autorización.
- Qué debo hacer yo (déjalo escrito paso a paso en `docs/integraciones/pendiente-api.md`): crear una cuenta de correo en Hostinger para el remitente (por ejemplo `contacto@sebastiandev.pro`), configurar las variables en hPanel y autorizarte la prueba real. Nunca me pidas contraseñas en el chat.
- Mientras el endpoint no esté desplegado, el formulario usa un modo simulado solo en desarrollo y pruebas, y no envía nada real.
- Criterio de aceptación de la fase: un mensaje enviado desde el sitio publicado llega al correo configurado en `CONTACT_TO_EMAIL`.

### FASE 6: Despliegue en Hostinger
- Publicación como sitio estático desde GitHub (rama `main`), directorio de salida `dist`. Verifica en la documentación vigente de Hostinger qué opciones ofrece mi plan para sitios estáticos desde GitHub, y propón la alternativa más simple si no existe.
- Primero un despliegue de prueba ("hola mundo") para validar el mecanismo; después el sitio completo.
- El dominio principal hoy está en el constructor de Hostinger (AI Builder): documenta el cambio paso a paso y haz que yo valide antes de reemplazar el sitio actual. No cambies nada en mi cuenta de Hostinger; dime exactamente qué hacer y yo lo ejecuto.
- Cabeceras de seguridad y caché (`.htaccess` en `public/`), redirección de `www` y de http a https.
- Documentar en `DEPLOY.md`.

### FASE 7: Calidad y puesta en producción
- Comprobaciones automáticas: `astro check`, compilación sin avisos, enlaces rotos, validación de HTML.
- Auditoría de rendimiento y accesibilidad (Lighthouse y axe) con objetivo ≥ 95 en rendimiento, accesibilidad, buenas prácticas y SEO.
- Pruebas de desbordes a 360/390/768/1280 px en claro y con movimiento reducido.
- `npm audit` sin vulnerabilidades altas, y revisión con semgrep si está disponible.
- Informe final de producción con lo verificado y lo no verificado.

### FASE 8: Preparación para el panel (sin construirlo)
- Documentar en `docs/panel.md` cómo se enlazará el panel: URL, cookies compartidas del dominio `.sebastiandev.pro`, CORS y qué datos de este sitio saldrían de la API.
- Dejar los datos de la FASE 2 en un formato que pueda sustituirse por llamadas a la API sin tocar los componentes.
- Este proyecto no contiene código del panel.

---

## Preferencias de diseño:

- Basarse siempre en `template-ux/index.html`: paleta oscura con acentos lavanda/morado y menta, tipografías Manrope y DM Mono, animaciones suaves.
- Cualquier cambio visual fuera de la FASE 3 requiere mi confirmación.

---

## Estructura de archivos:
- `template-ux/` (diseño de referencia, solo lectura)
- `src/`, `public/`, `docs/`, `specs/`
- `CLAUDE.md`, `MODULOS.md`, `README.md`, `DEPLOY.md`
- `plan-implementacion.md` (plan de implementación)
- `project-map.md` (estado de tareas por fase con IDs `F{fase}.{tarea}`)
- `prompts.md` (cada prompt nuevo que haga, en orden)

---

## Método de trabajo:

- Estudia el proyecto antes de escribir código y propón el plan en `plan-implementacion.md`; si ves una optimización, indícala en el plan.
- Sigue el ciclo SDD en cada tarea: especificación en `specs/` → plan → implementación → verificación.
- Trabaja por fases y detente al terminar cada una para que yo pruebe, corrija y apruebe antes de seguir.
- Verifica con mediciones de texto (estilos computados, `getBoundingClientRect`, `scrollWidth`, salidas de herramientas). No uses capturas de pantalla ni imágenes.
- Crea tu propio entorno de pruebas aislado. Nunca me pidas credenciales.
- Actualiza `project-map.md` cada vez que cierres una tarea y guarda cada prompt nuevo en `prompts.md`.
- Git: `main` es producción y solo yo la fusiono y la empujo; trabaja en `develop` y en ramas `modulo/<dominio>` según `MODULOS.md`; los PR se fusionan con "Create a merge commit".

---

## Modo implementación:
- Solo código, mínimos comentarios, el código debe ser autoexplicativo.
- Comunícate conmigo en español y con informes breves por punto; no expliques qué hace el código en el chat.
- Si hay ambigüedad, asume la decisión más simple que no rompa algo. Si es una regla de negocio o requiere mi autorización, pregunta.
