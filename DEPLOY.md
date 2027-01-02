# Despliegue en Hostinger

> **Estado: preparación, no publicado.** Este documento deja todo listo para publicar, pero
> ningún paso de este archivo se ha ejecutado sobre tu cuenta de Hostinger ni sobre el dominio
> `sebastiandev.pro`. Todos los pasos de esta guía los ejecutas tú; yo no tengo ni pediré tus
> credenciales de Hostinger.

## Situación actual del dominio (importante, léelo antes de seguir)

Hoy `sebastiandev.pro` está publicado con el **constructor de Hostinger (AI Builder)**. Los
sitios de AI Builder **no admiten integración con Git** — es una limitación del producto, no algo
que se pueda activar desde su panel. Para publicar este sitio (generado con Astro, estático) hace
falta un sitio de hosting normal (PHP/HTML), no un sitio AI Builder.

**Camino recomendado (el menos arriesgado):**
1. Crea un sitio nuevo en tu plan de Hostinger, apuntado primero a un subdominio o dominio
   temporal (por ejemplo `nuevo.sebastiandev.pro` o un dominio de prueba), **no** al dominio
   principal todavía.
2. Publica ahí la build de este repositorio (pasos abajo) y verifícala completa.
3. Solo cuando la hayas revisado y estés conforme, decide cómo mover `sebastiandev.pro` para que
   apunte a ese sitio nuevo en vez del AI Builder.

**Punto sin confirmar (pregúntaselo a soporte de Hostinger antes del paso 3):** no encontré
documentación oficial de Hostinger que diga si un dominio puede "reconectarse" desde un sitio AI
Builder hacia un sitio normal sin borrar antes el sitio AI Builder, ni si borrar el sitio AI
Builder borra también el dominio o solo el contenido. Antes de tocar el dominio principal,
pregúntale a soporte de Hostinger (chat en vivo) exactamente eso, o guarda una copia/exportación
del sitio AI Builder actual por si acaso.

## Paso a paso: publicar el sitio estático desde GitHub

1. Entra a **hPanel** → tu sitio (o "Agregar un sitio nuevo" si sigues el camino recomendado de
   arriba con un subdominio temporal).
2. Busca la sección **Avanzado → Git** (el nombre exacto puede variar según tu plan).
3. Conecta tu cuenta de GitHub si no lo has hecho (botón de autorización OAuth).
4. Selecciona el repositorio `sebastiandev-web`, rama `main`.
5. En "Directorio de publicación" o "Directorio de salida", escribe `dist`. Si el formulario no
   tiene ese campo y solo permite la raíz del repositorio, dímelo y ajusto la configuración de
   Astro para compilar a otra carpeta o agrego un paso de compilación en GitHub Actions en su
   lugar — no lo cambies tú a mano.
6. Guarda. Hostinger debería clonar el repositorio y, si detecta `package.json`, ejecutar
   `npm install && npm run build` automáticamente antes de publicar `dist/`. Si no lo hace solo,
   busca la opción de "comando de compilación" y pon `npm run build`.
7. Cada vez que se haga push a `main`, Hostinger debería volver a publicar solo. La primera vez,
   espera a que el panel muestre "completado" y abre la URL temporal que te dé para revisar antes
   de apuntar el dominio final.

## Si tu plan no ofrece Git (alternativa más simple)

Si no ves la opción de Git en tu plan, la alternativa es manual:
1. En tu máquina (o pídeme que lo haga y te entregue el archivo): `npm run build`, lo que genera
   la carpeta `dist/`.
2. En hPanel → **Administrador de archivos**, entra a la carpeta del sitio (`public_html` o la
   que corresponda al subdominio temporal) y sube el contenido de `dist/` (no la carpeta `dist`
   misma, lo de adentro).
3. Cada actualización futura repite estos dos pasos — es más manual que la opción Git, pero
   funciona en cualquier plan con PHP/HTML.

## Después de publicar: verifica tú mismo

1. Abre el sitio en el navegador y revisa 2-3 páginas.
2. Comprueba las cabeceras y redirecciones que agrega `public/.htaccess` (ya incluido en este
   repositorio, se sube junto con `dist/`):
   ```
   curl -I http://www.sebastiandev.pro/
   curl -I https://sebastiandev.pro/
   ```
   El primero debe responder `301` hacia `https://sebastiandev.pro/` (sin `www`); el segundo debe
   traer las cabeceras `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options` y
   `Referrer-Policy`.
3. **Si las cabeceras no aparecen**: es probable que el CDN propio de Hostinger las esté
   descartando (reportado por otros usuarios de Hostinger, no confirmado en tu cuenta). Si pasa
   esto, la solución más simple es activar Cloudflare (gratis) delante del sitio y configurar ahí
   las mismas cabeceras — avísame si llegas a este punto y te indico cómo.
4. Revisa que `.htaccess` esté activo: en planes Agency de Hostinger, `.htaccess` puede venir
   desactivado por defecto y hay que activarlo desde el Dashboard del sitio (Configuración); en
   planes normales ya viene activo.

## Certificado HTTPS

Hostinger emite certificados SSL gratis (Let's Encrypt) automáticamente para dominios apuntados a
su hosting. Una vez el dominio apunte al sitio nuevo, confírmalo en hPanel → SSL y activa
"Forzar HTTPS" si el panel lo ofrece como opción aparte (aunque el `.htaccess` ya lo fuerza).

## Lista de verificación previa a publicar

**Ya verificado en este repositorio (FASE 7, ver `specs/calidad.md`):**
- [x] Build sin errores, 7 páginas.
- [x] Lighthouse accesibilidad/buenas prácticas/SEO 100/100 (inicio, móvil y escritorio).
- [x] 0 enlaces internos rotos.
- [x] Sin desbordes a 360/390/768/1280 px.
- [x] 0 errores de consola.
- [x] `npm audit`: sin vulnerabilidades altas nuevas (las existentes están en
  `SECURITY-BACKLOG.md`, pendientes de una actualización mayor de Astro).

**Pendiente — solo se puede verificar ya publicado, no antes:**
- [ ] Certificado HTTPS válido en el dominio real.
- [ ] Redirección `http` → `https` y `www` → sin `www` funcionando de verdad (`curl -I`).
- [ ] Cabeceras de seguridad de `.htaccess` llegando de verdad (puede bloquearlas el CDN de
  Hostinger, ver arriba).
- [ ] `sitemap.xml` accesible en `https://sebastiandev.pro/sitemap.xml` y enviado a Google Search
  Console / Bing Webmaster Tools (pendiente de FASE 4, lo haces tú: no se envían datos a Google
  sin que tú mismo lo hagas desde tu cuenta).
- [ ] Las 3 tareas en cola de aprobación (correo/redes reales, auditoría de calidad,
  preparación del panel) aprobadas y fusionadas en `develop` antes de publicar `main`, para no
  publicar con el correo de ejemplo todavía activo.
