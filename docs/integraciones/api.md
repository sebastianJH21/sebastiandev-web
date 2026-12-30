# Documentación de la API — copia local

> Copia literal, para referencia sin depender del repositorio `api-sebastian-dev`.
> Fuente: `C:\Desarrollo\api-sebastian-dev\docs\API.md` y
> `C:\Desarrollo\api-sebastian-dev\docs\INTEGRACION-AGENTES.md` (copiados el 2026-12-29).
> Si la API cambia, hay que volver a copiar estos archivos; no editar a mano.
>
> **Nota para este proyecto:** hoy la API solo documenta `/v1/festivos`, `/v1/salud` y
> `/v1/openapi.json` (API pública de festivos de Colombia, sin autenticación). **No existe
> todavía ningún endpoint `/v1/contacto`.** Ese contrato se especificará en la FASE 5, en
> `docs/integraciones/pendiente-api.md` (aún no creado), y se implementará en el otro
> repositorio, no en este.

---

## API.md

# API de festivos de Colombia — referencia v1

API pública de solo lectura, sin claves ni autenticación. URL base:

```
https://api.sebastiandev.pro
```

## Versionado

Todas las rutas están bajo `/v1`. Un cambio **incompatible** de contrato
(quitar un campo, cambiar su tipo, cambiar un código de estado para el
mismo caso) se publica como `/v2`; `/v1` nunca cambia de forma incompatible
una vez publicado. Un cambio compatible (agregar un campo opcional nuevo,
agregar un endpoint) sí puede llegar a `/v1`.

La especificación machine-readable (OpenAPI 3.1) está siempre disponible en:

```
GET /v1/openapi.json
```

## `GET /v1/festivos/:pais/:anio`

Devuelve los festivos de un país para un año.

- `pais`: por ahora solo `CO` está soportado. Se acepta en mayúsculas o
  minúsculas (`co`, `CO`, `Co`); la API lo normaliza a mayúsculas. La forma
  canónica documentada es `CO`.
- `anio`: entero entre 2020 y el año actual + 2 (por ejemplo, en 2026 el
  rango válido es 2020-2028).
- Parámetros de consulta (`?algo=valor`) se ignoran: no afectan la
  respuesta ni causan error.

### Ejemplo de petición

```bash
curl https://api.sebastiandev.pro/v1/festivos/CO/2027
```

### Ejemplo de respuesta (dato real, ver `docs/ejemplos/co-2027.json`)

```json
{
  "pais": "CO",
  "anio": 2027,
  "actualizado": "2026-12-23",
  "festivos": [
    { "fecha": "2027-01-01", "nombre": "Año Nuevo" },
    { "fecha": "2027-01-11", "nombre": "Epifanía" }
  ]
}
```

Siempre hay entre 12 y 25 festivos. `actualizado` es la fecha (`AAAA-MM-DD`)
en que la API confirmó por última vez este dato contra la fuente oficial.

### Cabeceras de caché y peticiones condicionales

Toda respuesta `200` incluye:

```
Cache-Control: public, max-age=3600, stale-while-revalidate=86400
ETag: "<hash>"
Last-Modified: <fecha HTTP>
```

Para evitar descargar el mismo dato dos veces, envía el `ETag` recibido en
`If-None-Match` en la siguiente petición:

```bash
curl -i https://api.sebastiandev.pro/v1/festivos/CO/2027 \
  -H 'If-None-Match: "<etag-de-la-respuesta-anterior>"'
```

Si el dato no cambió, la respuesta es `304 Not Modified` con cuerpo vacío
(no gasta tu cuota de lectura ni los bytes del JSON completo).

## `GET /v1/salud`

```json
{ "estado": "ok" }
```

Sin cabeceras de caché. Útil para monitoreo externo.

## `GET /v1/openapi.json`

Devuelve esta misma referencia en formato OpenAPI 3.1 / JSON, generada a
partir de `openapi.yaml`. Pensado para que una herramienta o un agente de
código genere un cliente o valide el contrato automáticamente.

## Códigos de estado

| Código | Cuándo |
|---|---|
| `200` | Petición válida, datos disponibles. |
| `304` | `If-None-Match` coincide con el `ETag` actual; cuerpo vacío. |
| `404` | `pais` no soportado (solo `CO` por ahora). |
| `405` | Método HTTP no permitido en una ruta que existe (solo `GET`). |
| `422` | `anio` no numérico o fuera de rango (2020..actual+2). |
| `429` | Límite de peticiones por IP excedido. |
| `5xx` | Error del servidor, o datos temporalmente no disponibles (origen caído y sin caché ni semilla). |

## Forma de los errores

Todo error (4xx y 5xx) responde el mismo sobre:

```json
{ "error": { "codigo": "NO_ENCONTRADO", "mensaje": "País no soportado actualmente" } }
```

Ver `docs/ejemplos/error-pais-no-soportado.json` para un ejemplo real.

| `codigo` | HTTP |
|---|---|
| `NO_ENCONTRADO` | 404 |
| `METODO_NO_PERMITIDO` | 405 |
| `VALIDACION` | 422 |
| `LIMITE_PETICIONES` | 429 |
| `NO_DISPONIBLE` | 503 |
| `ERROR_INTERNO` | 500 |

`mensaje` siempre está en español y nunca incluye detalles internos
(trazas, rutas de archivo, texto del proveedor de datos).

## Límites de uso

Límite general por IP (valor típico en producción, puede variar): ver la
cabecera `RateLimit-Limit`/`RateLimit-Remaining`/`RateLimit-Reset` de
cualquier respuesta. Al superarlo, la API responde `429` con el error
`LIMITE_PETICIONES`; espera a que `RateLimit-Reset` llegue a 0 segundos
antes de reintentar.

## Buenas prácticas para clientes

Esta API publica festivos, un dato que cambia como mucho unas pocas veces
al año (una ley nueva, una corrección). **No hay ninguna razón para
consultarla más de una vez al día por país/año**, y ninguna para
consultarla en cada petición de página de tu aplicación.

1. **Consulta como máximo una vez al día**, con un retraso aleatorio (por
   ejemplo, una tarea programada entre la 1 a.m. y las 5 a.m., con un
   `sleep` aleatorio de unos minutos) para no concentrar tráfico a la
   misma hora que todos los demás clientes.
2. **Usa `ETag`/`If-None-Match`** en cada consulta de seguimiento: la
   mayoría de los días la respuesta será `304` y no gastarás ancho de
   banda ni cuota.
3. **Guarda el resultado en tu propia base de datos** y sirve desde ahí a
   tus usuarios. Esta API no está pensada para ser llamada en el camino
   crítico de una petición de usuario final.
4. **Nunca llames a esta API en cada petición de página.** Llama una vez
   al día (punto 1) y lee tu copia local el resto del tiempo.
5. **Trata una respuesta vacía, inválida o fuera de rango (festivos < 12
   o > 25, fechas mal formadas) como un error, no como "sin festivos".**
   Conserva el último dato bueno que tengas guardado; no borres ni
   sobrescribas tu copia local con algo sospechoso.
6. **Maneja explícitamente**:
   - `304`: no hagas nada, tu copia local sigue vigente.
   - `404`: el país no está soportado; no reintentes.
   - `429`: espera y reintenta más tarde (respeta `RateLimit-Reset`), con
     backoff si vuelve a pasar.
   - `5xx`: la API tiene un problema temporal; reintenta más tarde y, si
     persiste, sigue sirviendo tu último dato local bueno.

## Qué NO documenta esta referencia

Este documento no incluye ningún endpoint de administración ni nada que
requiera credenciales: la API pública es exclusivamente de solo lectura.

---

## INTEGRACION-AGENTES.md

# Integración para agentes de código — API de festivos de Colombia

Este documento es autocontenido: un agente de código de **otro** proyecto
(por ejemplo AgenderCMS) puede integrar esta API leyendo solo este archivo,
sin clonar ni leer el repositorio `api-sebastian-dev`.

## Contexto para el agente que lee esto

- Esta API (`https://api.sebastiandev.pro`) es pública, de solo lectura, sin
  claves ni autenticación.
- AgenderCMS (Laravel 13, PHP 8.4) tiene **un despliegue por psicóloga,
  cada uno con su propia base de datos**. Cada despliegue debe traer su
  propia copia local de festivos; no hay una base de datos compartida entre
  despliegues.
- Variable de entorno sugerida: `FESTIVOS_API_URL`, por defecto
  `https://api.sebastiandev.pro`. Úsala siempre en vez de hardcodear la URL,
  para poder apuntar a un entorno de pruebas si hace falta.

## Cómo se mantiene el dato (léelo antes de integrar)

**Esta API es la única fuente de verdad de festivos para mis apps.** Si una
ley cambia un festivo (por ejemplo, una sentencia de la Corte
Constitucional), el cambio se refleja **únicamente** en esta API; ningún
otro sistema debe mantener su propia tabla de festivos "a mano". El rol de
cada aplicación cliente (como AgenderCMS) es sincronizar periódicamente
desde aquí y servir desde su copia local — nunca inventar, corregir o
completar festivos por su cuenta.

## Contrato (JSON Schema)

### `GET {FESTIVOS_API_URL}/v1/festivos/{pais}/{anio}`

```json
{
  "type": "object",
  "required": ["pais", "anio", "actualizado", "festivos"],
  "properties": {
    "pais": { "type": "string", "const": "CO" },
    "anio": { "type": "integer" },
    "actualizado": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
    "festivos": {
      "type": "array",
      "minItems": 12,
      "maxItems": 25,
      "items": {
        "type": "object",
        "required": ["fecha", "nombre"],
        "properties": {
          "fecha": { "type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}$" },
          "nombre": { "type": "string" }
        }
      }
    }
  }
}
```

### Error (cualquier código ≥ 400)

```json
{
  "type": "object",
  "required": ["error"],
  "properties": {
    "error": {
      "type": "object",
      "required": ["codigo", "mensaje"],
      "properties": {
        "codigo": { "type": "string" },
        "mensaje": { "type": "string" }
      }
    }
  }
}
```

La especificación completa (OpenAPI 3.1) está en `GET
{FESTIVOS_API_URL}/v1/openapi.json`; úsala si tu agente puede generar un
cliente automáticamente.

## Reglas de consumo (obligatorias)

1. **Frecuencia: como máximo una vez al día**, con un retraso aleatorio
   (no todas las instalaciones a la misma hora). Usa una tarea programada
   (`schedule:run` de Laravel), no una llamada en el camino de una
   petición HTTP de usuario.
2. **Usa `ETag`/`If-None-Match`**: guarda el `ETag` de la última respuesta
   exitosa y envíalo en `If-None-Match` la próxima vez. Un `304` significa
   "no hagas nada, tu copia sigue vigente".
3. **Valida estrictamente antes de guardar**: fechas con formato
   `AAAA-MM-DD` reales (que `Carbon::createFromFormat` no rechace) y
   `festivos.length` entre 12 y 25. Cualquier otra cosa (vacío, formato
   raro, fuera de ese rango) es una respuesta inválida.
4. **Nunca borres datos locales por una respuesta vacía o inválida.** Si
   la validación del punto 3 falla, descarta esa respuesta entera y
   conserva lo que ya tenías guardado. Un festivo mal guardado por un bug
   del cliente es peor que uno desactualizado.
5. **Si la API falla** (timeout, `5xx`, `429`, error de red): no toques la
   tabla local; reintenta en la siguiente ejecución programada. No hay que
   alertar a la psicóloga por esto salvo que lleve muchos días fallando.
6. **Semilla local de respaldo**: en el primer arranque de un despliegue
   nuevo, si la API no responde y no hay datos locales, usa los fixtures
   de `docs/ejemplos/co-2026.json` / `co-2027.json` de este mismo
   documento (cópialos a tu proyecto) como arranque en frío, y programa un
   reintento normal para reemplazarlos apenas la API esté disponible.

## Ejemplo completo en Laravel (PHP 8.4)

```php
<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use App\Models\Festivo;
use Carbon\Carbon;

class SincronizadorFestivos
{
    public function sincronizar(string $pais = 'CO', ?int $anio = null): void
    {
        $anio ??= now()->year;
        $url = rtrim(config('services.festivos.url', env('FESTIVOS_API_URL', 'https://api.sebastiandev.pro')), '/');
        $etagPrevio = cache()->get("festivos.etag.$pais.$anio");

        try {
            $respuesta = Http::timeout(5)
                ->retry(3, 2000) // 3 intentos, 2s de espera entre cada uno
                ->withHeaders($etagPrevio ? ['If-None-Match' => $etagPrevio] : [])
                ->get("$url/v1/festivos/$pais/$anio");
        } catch (\Throwable $e) {
            Log::warning('Festivos: fallo de red, se conserva el dato local', ['error' => $e->getMessage()]);
            return;
        }

        if ($respuesta->status() === 304) {
            return; // sin cambios, nada que hacer
        }

        if ($respuesta->failed()) {
            Log::warning('Festivos: la API respondió error, se conserva el dato local', [
                'status' => $respuesta->status(),
                'codigo' => $respuesta->json('error.codigo'),
            ]);
            return;
        }

        $cuerpo = $respuesta->json();
        if (! $this->esValido($cuerpo)) {
            Log::warning('Festivos: respuesta con forma inválida, se descarta y se conserva el dato local');
            return;
        }

        foreach ($cuerpo['festivos'] as $festivo) {
            Festivo::updateOrCreate(
                ['pais' => $cuerpo['pais'], 'fecha' => $festivo['fecha']],
                ['nombre' => $festivo['nombre']],
            );
        }

        if ($etag = $respuesta->header('ETag')) {
            cache()->forever("festivos.etag.$pais.$anio", $etag);
        }
    }

    private function esValido(?array $cuerpo): bool
    {
        if (! $cuerpo || empty($cuerpo['festivos'])) {
            return false;
        }
        $festivos = $cuerpo['festivos'];
        if (count($festivos) < 12 || count($festivos) > 25) {
            return false;
        }
        foreach ($festivos as $f) {
            if (empty($f['fecha']) || empty($f['nombre'])) {
                return false;
            }
            if (! Carbon::hasFormat($f['fecha'], 'Y-m-d')) {
                return false;
            }
        }
        return true;
    }
}
```

Llama `app(SincronizadorFestivos::class)->sincronizar()` desde una tarea
programada diaria en `routes/console.php`, con un retraso aleatorio:

```php
Schedule::call(fn () => app(SincronizadorFestivos::class)->sincronizar())
    ->dailyAt('02:00')
    ->randomize_minutes = rand(0, 180); // ajusta según tu versión de Laravel
```

(En Laravel 13, usa el método de retraso aleatorio disponible en esa
versión del scheduler; el punto clave es no correr todos los despliegues
exactamente a la misma hora.)

## Ejemplo mínimo en Node (sin dependencias)

```javascript
const URL_BASE = process.env.FESTIVOS_API_URL || 'https://api.sebastiandev.pro';

async function sincronizarFestivos(pais = 'CO', anio = new Date().getFullYear()) {
  const etagPrevio = await obtenerEtagGuardado(pais, anio); // tu propia persistencia

  const res = await fetch(`${URL_BASE}/v1/festivos/${pais}/${anio}`, {
    signal: AbortSignal.timeout(5000),
    headers: etagPrevio ? { 'If-None-Match': etagPrevio } : {},
  });

  if (res.status === 304) return; // sin cambios
  if (!res.ok) return; // error de la API: conserva el dato local, reintenta mañana

  const cuerpo = await res.json();
  if (!esValido(cuerpo)) return; // respuesta inválida: conserva el dato local

  await guardarFestivosLocal(cuerpo.pais, cuerpo.festivos); // tu propio upsert por fecha
  await guardarEtag(pais, anio, res.headers.get('etag'));
}

function esValido(cuerpo) {
  const f = cuerpo?.festivos;
  return (
    Array.isArray(f) &&
    f.length >= 12 &&
    f.length <= 25 &&
    f.every((x) => /^\d{4}-\d{2}-\d{2}$/.test(x?.fecha) && typeof x?.nombre === 'string' && x.nombre)
  );
}
```

## Checklist de pruebas (con la API simulada)

No llames a la API real en tus pruebas. En Laravel, usa `Http::fake()` con
los fixtures de este documento:

```php
use Illuminate\Support\Facades\Http;

test('guarda los festivos cuando la API responde 200', function () {
    Http::fake([
        'api.sebastiandev.pro/*' => Http::response(
            json_decode(file_get_contents(base_path('docs/ejemplos/co-2027.json')), true),
            200,
        ),
    ]);
    app(SincronizadorFestivos::class)->sincronizar('CO', 2027);
    expect(Festivo::where('pais', 'CO')->count())->toBeGreaterThanOrEqual(12);
});

test('no borra nada cuando la API responde error', function () {
    Http::fake([
        'api.sebastiandev.pro/*' => Http::response(
            json_decode(file_get_contents(base_path('docs/ejemplos/error-pais-no-soportado.json')), true),
            404,
        ),
    ]);
    $antes = Festivo::count();
    app(SincronizadorFestivos::class)->sincronizar('CO', 2027);
    expect(Festivo::count())->toBe($antes);
});

test('no hace nada con 304', function () {
    Http::fake(['api.sebastiandev.pro/*' => Http::response('', 304)]);
    $antes = Festivo::count();
    app(SincronizadorFestivos::class)->sincronizar('CO', 2027);
    expect(Festivo::count())->toBe($antes);
});

test('descarta una respuesta con festivos fuera de rango', function () {
    Http::fake([
        'api.sebastiandev.pro/*' => Http::response(['pais' => 'CO', 'anio' => 2027, 'actualizado' => '2026-12-23', 'festivos' => []], 200),
    ]);
    $antes = Festivo::count();
    app(SincronizadorFestivos::class)->sincronizar('CO', 2027);
    expect(Festivo::count())->toBe($antes); // 0 festivos es inválido, no "sin festivos"
});
```

Fixtures disponibles junto a este documento: `docs/ejemplos/co-2026.json`,
`docs/ejemplos/co-2027.json`, `docs/ejemplos/error-pais-no-soportado.json`
(copias literales de datos reales).

## Qué NO hacer

- **No pidas ni envíes ninguna clave**: esta API no tiene autenticación;
  si algo te pide una clave para "festivos de Colombia", no es esta API.
- **No envíes datos de usuarios ni de la psicóloga a esta API**: es de
  solo lectura, no acepta `POST` público. Nunca incluyas datos clínicos,
  nombres de pacientes ni nada identificable en la URL o en cabeceras.
- **No consultes la API en cada petición de página** ni en el hilo de una
  petición HTTP de un usuario final: siempre desde una tarea programada,
  contra tu copia local.
- **No confíes en una respuesta sin validarla** (reglas de consumo,
  punto 3): un JSON con forma inesperada se descarta, nunca se guarda tal
  cual.
- **No tomes como automático** el añadir el campo "pais" como clave
  primaria distinta del país real: solo existe `CO` hoy; si tu esquema
  asume multi-país, no inventes datos para otros países que esta API no
  sirve.
