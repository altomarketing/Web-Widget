# Web-Widget — Reglas y Conocimiento del Proyecto

## Descripción General
**Web-Widget** es un catálogo de widgets embebibles en **100% HTML + CSS + JavaScript puro**, con una portada informativa (`index.html`) y páginas HTML por sección (`generales.html`, `argentina.html`, `deportes.html`, `cristiano.html`) que comparten estilos (`css/style.css`), motor (`js/widgets.js`) y cargador Shadow DOM (`embed.js`), sin PHP, sin dependencias externas y desplegado en **Cloudflare Pages** bajo el dominio canónico **`https://widgets.radionube.online/`**.

## Flujo de Trabajo (Local primero, Producción con confirmación)
- **Trabajar siempre en local en esta PC:** Después de cada cambio, levantar o mantener activo un servidor HTTP local (ej. `python3 -m http.server 8090`) y entregar al usuario el enlace local (`http://localhost:8090/`) para que pueda probarlo antes de publicar.
- **No subir a producción automáticamente:** No ejecutar `git push` a `main` (Cloudflare Pages) sin antes preguntarle al usuario y recibir su confirmación explícita.

## Estética y Diseño
- Basado en la estética de `https://miradio.link/modelos`:
  - Tipografía: `Plus Jakarta Sans`.
  - Color principal: `--acento: #2563EB` y `--acento-grad: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)`.
  - Fondo claro: `#EEF2F6` con brillos ambientales suaves en azul/índigo (`#93C5FD` / `#C7D2FE`).
  - Tarjetas: `#FFFFFF`, bordes `#E2E8F0`, textos `#0F172A` / `#64748B`.
- Soporta modo oscuro (`?tema=oscuro`) y color personalizado (`?color=%23HEX`).

## Reglas al Agregar un Nuevo Widget
1. **Ubicación por sección:** Agregar el `<section class="widget" id="widget-nombre">` en el HTML de la sección correspondiente (`generales.html`, `argentina.html`, `cristiano.html` o una nueva página HTML) y su enlace ancla en `.nav-anclas`.
2. **Estructura del widget:** Incluir cabecera (`.widget-head`) y botón `<button type="button" class="btn-copiar" data-copiar="nombre">📋 Copiar código</button>`.
3. **Soporte para embebido (`?vista=...&embed=1`):**
   - Registrar la clave en `vistasMap`, su página en `vistaPagina` y su altura sugerida en `altos` dentro de `js/widgets.js`.
   - Proteger cualquier acceso al DOM con `if (document.getElementById(...))` para que `js/widgets.js` funcione sin errores en todas las páginas.
   - Si el widget tiene formularios de configuración (ciudad, slug, horario, etc.), ocultarlos en `body.modo-embed` para que al pegarse en otra web se vea limpio.
   - Si el widget es interactivo para el visitante final (como *Caja de Promesas* o *Conversor*), mantener sus controles visibles incluso en `modo-embed`.
4. **APIs gratuitas y resiliencia:**
   - Usar únicamente APIs públicas con CORS abierto y sin API key.
   - Incluir `AbortController` / timeout y respaldo local cuando aplique (como en Salmo y Proverbio del Día con `bolls.life`).
5. **Directivas SEO y Micro-Firma Obligatoria (`SEO.md`):**
   - **ANTES de agregar un nuevo widget, modificar los botones de copiado o crear una nueva página de sección, es OBLIGATORIO leer y cumplir `SEO.md`.**
   - Registrar siempre la clave del nuevo widget en `DESTINO_SEO_WIDGET` (`js/widgets.js`) para que tanto `📋 Copiar Script` como `🖼️ iframe` incluyan en el HTML plano (*Light DOM*) la micro-firma dofollow (`rel="noopener"`) con el isotipo `13×13` (`alt="RadioNube"`) y enlace contextual con UTMs hacia `https://www.radionube.online/...`.
   - Utilizar siempre `https://widgets.radionube.online/` como dominio público canónico (nunca `radionube-widgets.pages.dev`) y mantener actualizado `sitemap.xml` si se agregan nuevas páginas HTML.

## Catálogo Actual (78 Widgets en 12 Secciones)
*(Nota: Al agregar o quitar widgets o secciones, actualizar también el contador en `index.html`.)*
| Clave (`?vista=`) | Página | Widget | Fuente / API |
|---|---|---|---|
| `cripto` | `generales.html` | Criptomonedas (BTC, ETH, USDT) | `api.coingecko.com/api/v3/simple/price` |
| `clima` | `generales.html` | Clima por Ciudad (estilo Facilweb) | Open-Meteo Geocoding + Forecast |
| `clima-5d` | `generales.html` | Clima Próximos 5 Días | Open-Meteo Geocoding + Forecast Daily |
| `reloj` | `generales.html` | Reloj Mundial por Ciudad | Open-Meteo Geocoding + `Intl.DateTimeFormat` |
| `efemerides` | `generales.html` | Efemérides Latinas | Wikipedia REST `onthisday/events` |
| `frase` | `generales.html` | Frase del Día | Rotación diaria local |
| `horoscopo` | `generales.html` | Horóscopo del Día (12 signos) | Generación diaria por signo y fecha |
| `radio` | `generales.html` | Mini-Widget "Sonando Ahora" | `json.servidordeapp.net/{slug}.json` |
| `dolar` | `argentina.html` | Cotización del Dólar (AR) | `dolarapi.com/v1/dolares` |
| `dolar-simple` | `argentina.html` | Dólar Oficial y Blue | `dolarapi.com/v1/dolares` |
| `conversor` | `argentina.html` | Conversor USD / EUR ↔ ARS | `dolarapi.com/v1/dolares` y `/cotizaciones/eur` |
| `economia` | `argentina.html` | Inflación y Riesgo País (AR) | `api.argentinadatos.com/v1/finanzas/indices/` |
| `feriados` | `argentina.html` | Próximos Feriados (Argentina) | `api.argentinadatos.com/v1/feriados/` |
| `quiniela` | `argentina.html` | Quiniela en Vivo (Nacional y Provincias) | `quiniela.loteriadelaciudad.gob.ar` |
| `dolar-co` | `colombia.html` | Dólar y Divisas (Colombia) | `co.dolarapi.com/v1/cotizaciones` |
| `conversor-co` | `colombia.html` | Conversor USD / EUR ↔ COP | `co.dolarapi.com/v1/cotizaciones` |
| `feriados-co` | `colombia.html` | Próximos Feriados (Colombia) | `date.nager.at/api/v3/NextPublicHolidays/CO` |
| `dolar-cl` | `chile.html` | Dólar y Divisas (Chile) | `cl.dolarapi.com/v1/cotizaciones` |
| `conversor-cl` | `chile.html` | Conversor USD / EUR ↔ CLP | `cl.dolarapi.com/v1/cotizaciones` |
| `feriados-cl` | `chile.html` | Próximos Feriados (Chile) | `date.nager.at/api/v3/NextPublicHolidays/CL` |
| `dolar-uy` | `uruguay.html` | Dólar y Divisas (Uruguay) | `uy.dolarapi.com/v1/cotizaciones` |
| `conversor-uy` | `uruguay.html` | Conversor USD / EUR ↔ UYU | `uy.dolarapi.com/v1/cotizaciones` |
| `feriados-uy` | `uruguay.html` | Próximos Feriados (Uruguay) | `date.nager.at/api/v3/NextPublicHolidays/UY` |
| `dolar-mx` | `mexico.html` | Dólar en México | `mx.dolarapi.com/v1/cotizaciones` |
| `conversor-mx` | `mexico.html` | Conversor USD ↔ MXN | `mx.dolarapi.com/v1/cotizaciones` |
| `feriados-mx` | `mexico.html` | Días Festivos (México) | `date.nager.at/api/v3/NextPublicHolidays/MX` |
| `sismos-mx` | `mexico.html` | Últimos Sismos en México | `earthquake.usgs.gov` GeoJSON |
| `futbol-arg` | `deportes.html` | Liga Profesional (Argentina) | ESPN `soccer/arg.1` |
| `futbol-col` | `deportes.html` | Liga BetPlay (Colombia) | ESPN `soccer/col.1` |
| `futbol-chi` | `deportes.html` | Primera División (Chile) | ESPN `soccer/chi.1` |
| `futbol-uru` | `deportes.html` | Liga Uruguaya (Uruguay) | ESPN `soccer/uru.1` |
| `futbol-mex` | `deportes.html` | Liga MX (México) | ESPN `soccer/mex.1` |
| `futbol-concacaf` | `deportes.html` | Concacaf Champions Cup | ESPN `soccer/concacaf.champions` |
| `futbol-libertadores` | `deportes.html` | Copa Libertadores | ESPN `soccer/conmebol.libertadores` |
| `futbol-sudamericana` | `deportes.html` | Copa Sudamericana | ESPN `soccer/conmebol.sudamericana` |
| `futbol-laliga` | `deportes.html` | La Liga (España) | ESPN `soccer/esp.1` |
| `futbol-premier` | `deportes.html` | Premier League (Inglaterra) | ESPN `soccer/eng.1` |
| `futbol-champions` | `deportes.html` | UEFA Champions League | ESPN `soccer/uefa.champions` |
| `nba` | `deportes.html` | NBA en Vivo y Posiciones | ESPN `basketball/nba` |
| `f1` | `deportes.html` | Fórmula 1 · Gran Premio | ESPN `racing/f1/scoreboard` |
| `tenis` | `deportes.html` | Tenis ATP en Vivo | ESPN `tennis/atp/scoreboard` |
| `salmo` | `cristiano.html` | Salmo del Día (RVR1960) | `bolls.life` + respaldo local |
| `proverbio` | `cristiano.html` | Proverbio del Día (1 al 31) | `bolls.life` + respaldo local |
| `promesas` | `cristiano.html` | Caja de Promesas Bíblicas | Colección RVR1960 interactiva |
| `oracion` | `cristiano.html` | Motivo de Oración del Día | Rotación diaria local |
| `culto` | `cristiano.html` | Cuenta Regresiva al Próximo Culto | Reloj en vivo configurable |
| `lectura` | `cristiano.html` | Lectura Bíblica del Día | Plan anual AT / Salmos / NT |
