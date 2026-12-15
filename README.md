# Web-Widget

Catálogo de widgets en vivo **100% estáticos** (HTML + CSS + JavaScript puro) listos para embeber mediante `<iframe>` en cualquier sitio web y desplegar directamente en **Cloudflare Pages**.

## Características
- **Landing con menú de anclas:** Navegación rápida superior (se oculta automáticamente cuando el widget está embebido).
- **Botón "📋 Copiar código":** Genera y copia al portapapeles el `<iframe>` exacto de cada widget con su configuración actual.
- **Sin backend / Sin PHP:** Todas las consultas se realizan directo desde el navegador hacia APIs abiertas con CORS habilitado.

## Parámetros por URL
- `?vista=<nombre>`: Muestra un widget específico (ej. `dolar`, `dolar-simple`, `conversor`, `cripto`, `economia`, `clima`, `reloj`, `efemerides`, `feriados`, `salmo`, `proverbio`, `promesas`, `oracion`, `culto`, `lectura`, `frase`, `horoscopo`, `radio`, `futbol`).
- `?embed=1`: Oculta la barra superior y formularios de configuración.
- `?tema=oscuro`: Activa el modo oscuro.
- `?color=%232563EB`: Personaliza el color de acento.
- Parámetros específicos:
  - `clima` / `reloj`: `&ciudad=Londres`
  - `futbol`: `&liga=arg.1` (`conmebol.libertadores`, `esp.1`, `eng.1`, `uefa.champions`)
  - `horoscopo`: `&signo=aries`
  - `radio`: `&slug=radiomax`
  - `culto`: `&titulo=Culto%20Dominical&dia=0&hora=10:00`

## Despliegue en Cloudflare Pages
Subí directamente la carpeta `Web-Widget` (que contiene `index.html`) a Cloudflare Pages o conectala desde un repositorio Git sin comando de build (`Build command` vacío, `Output directory`: `/`).
