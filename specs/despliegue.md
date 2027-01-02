# FASE 6 — Despliegue en Hostinger, solo modo preparación (modulo/despliegue)

> Orden explícita del usuario (2027-01-02): "FASE 6 solo en modo preparación: deja lista la build
> estática, la guía paso a paso para mí en Hostinger (incluido qué hacer con el AI Builder del
> dominio principal, diciéndome exactamente qué pasos ejecuto yo) y la lista de verificación
> previa a publicar. No publiques ni toques el dominio."

## F6.1 — Cabeceras de seguridad y caché, redirecciones (`.htaccess`)

**Orden (CLAUDE.md FASE 6):** "Cabeceras de seguridad y caché (`.htaccess` en `public/`),
redirección de `www` y de http a https."

**Alcance real:** crear `public/.htaccess` con cabeceras de seguridad estándar (HSTS, nosniff,
X-Frame-Options, Referrer-Policy, Permissions-Policy básico), caché larga para activos con hash
(`_astro/`, fuentes, iconos) y redirecciones 301 de `http://` a `https://` y de `www.` a sin
`www`. No se activa hasta que el sitio se despliegue sobre Apache — no afecta nada en desarrollo
ni en este repositorio hoy.

**Decisión por falta de especificación:** la investigación (Hostinger, 2027-01) no confirma si el
plan del usuario usa Apache o Nginx, ni si el CDN de Hostinger bloquea cabeceras personalizadas en
`.htaccess`. Documento el archivo para Apache (lo más común en hosting compartido/Agency) y anoto
en `DEPLOY.md`, como paso de verificación para el usuario, que compruebe con `curl -I` tras
desplegar que las cabeceras llegan; si no llegan, la causa más probable es el CDN de Hostinger, y
la alternativa documentada es Cloudflare.

**Criterio de aceptación:** `public/.htaccess` existe, con sintaxis Apache válida, sin tocar nada
fuera de `public/`.

**Verificación:** lectura del archivo; no hay forma de probar `.htaccess` sin un servidor Apache
real (no se monta uno solo para esto, fuera de alcance de "modo preparación").

## F6.2 — Build estática lista

**Orden (CLAUDE.md FASE 6):** "Publicación como sitio estático... directorio de salida `dist`."
(verificar que la build de salida está lista, sin publicarla).

**Alcance real:** confirmar que `npm run build` genera `dist/` sin errores sobre el estado actual
de `develop` (con las 3 tareas de la cola de aprobación, F2.2/F7/F8, aún sin fusionar — la build
de referencia es la de `develop` tal como está hoy, no la de las ramas en cola).

**Criterio de aceptación:** build sin errores, recuento de páginas esperado.

**Verificación:** `npm run build` en esta rama (heredada de `develop`).

## F6.3 — `DEPLOY.md`: guía paso a paso para el usuario

**Orden (CLAUDE.md FASE 6):** "Verifica en la documentación vigente de Hostinger qué opciones
ofrece mi plan para sitios estáticos desde GitHub, y propón la alternativa más simple si no
existe." y "El dominio principal hoy está en el constructor de Hostinger (AI Builder): documenta
el cambio paso a paso y haz que yo valide antes de reemplazar el sitio actual. No cambies nada en
mi cuenta de Hostinger; dime exactamente qué hacer y yo lo ejecuto."

**Alcance real:** `DEPLOY.md` con dos caminos documentados, ambos ejecutados por el usuario, no
por mí:
1. Despliegue estático desde GitHub vía hPanel → Avanzado → Git (si el plan lo soporta).
2. Qué hacer con el dominio que hoy usa el AI Builder de Hostinger, porque **los sitios AI
   Builder no soportan integración con Git**: la opción menos destructiva es publicar el sitio
   nuevo en un dominio o subdominio temporal primero, verificarlo, y solo después apuntar el
   dominio principal hacia él — sin publicar ni tocar nada yo mismo.

**Decisión por falta de especificación:** la búsqueda no confirmó si Hostinger permite
"reconectar" el dominio principal a un sitio distinto sin antes eliminar el sitio AI Builder. Lo
marco en `DEPLOY.md` como pregunta para el soporte de Hostinger o para probarlo en el panel antes
de decidir, en vez de inventar un procedimiento — es una decisión que afecta el sitio en
producción (criterio de Autorización del sistema), así que no se ejecuta sin confirmación.

**Criterio de aceptación:** `DEPLOY.md` existe, con pasos numerados ejecutables por alguien sin
conocimientos técnicos, sin ninguna acción tomada por mí sobre la cuenta de Hostinger real.

**Verificación:** lectura del documento contra la orden del usuario.

## F6.4 — Lista de verificación previa a publicar

**Orden (CLAUDE.md FASE 6 + orden del usuario):** lista de verificación previa a publicar.

**Alcance real:** checklist en `DEPLOY.md` que junta lo ya verificado en FASE 7 (Lighthouse,
enlaces, accesibilidad) con lo que falta verificar ya en producción (certificado HTTPS, cabeceras
reales, redirecciones reales, Search Console) — sin marcarlos porque no se han hecho.

**Criterio de aceptación:** lista completa, cada ítem con su estado real (verificado en FASE 7 /
pendiente hasta publicar).

**Verificación:** cruce contra lo ya verificado y documentado en `specs/calidad.md`.
