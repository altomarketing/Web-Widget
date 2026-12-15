# Web-Widget — Reglas y Conocimiento del Proyecto

## Descripción General
**Web-Widget** es un catálogo de widgets embebibles en **100% HTML + CSS + JavaScript puro** en un único archivo estático (`index.html`), sin PHP, sin dependencias externas y listo para desplegar en **Cloudflare Pages** o cualquier hosting estático.

## Estética y Diseño
- Basado en la estética de `https://miradio.link/modelos`:
  - Tipografía: `Plus Jakarta Sans`.
  - Color principal: `--acento: #2563EB` y `--acento-grad: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)`.
  - Fondo claro: `#EEF2F6` con brillos ambientales suaves en azul/índigo (`#93C5FD` / `#C7D2FE`).
  - Tarjetas: `#FFFFFF`, bordes `#E2E8F0`, textos `#0F172A` / `#64748B`.
- Soporta modo oscuro (`?tema=oscuro`) y color personalizado (`?color=%23HEX`).

## Reglas al Agregar un Nuevo Widget
1. **Menú superior fijo (`.topbar-widgets`):** Agregar el enlace ancla `<a href="#widget-nombre">...</a>` dentro de `.nav-anclas`.
2. **Estructura del widget:** Crear `<section class="widget" id="widget-nombre">` con su cabecera (`.widget-head`) y botón `<button type="button" class="btn-copiar" data-copiar="nombre">📋 Copiar código</button>`.
3. **Soporte para embebido (`?vista=...&embed=1`):**
   - Registrar la clave en `vistasMap` y su altura sugerida en `altos` dentro del `<script>`.
   - Si el widget tiene formularios de configuración (ciudad, slug, horario, etc.), ocultarlos en `body.modo-embed` para que al pegarse en otra web se vea limpio.
   - Si el widget es interactivo para el visitante final (como *Caja de Promesas* o *Conversor*), mantener sus controles visibles incluso en `modo-embed`.
4. **APIs gratuitas y resiliencia:**
   - Usar únicamente APIs públicas con CORS abierto y sin API key.
   - Incluir `AbortController` / timeout y respaldo local cuando aplique (como en Salmo y Proverbio del Día con `bolls.life`).

## Catálogo Actual (19 Widgets)
| Clave (`?vista=`) | Widget | Fuente / API |
|---|---|---|
| `dolar` | Cotización del Dólar (AR) | `dolarapi.com/v1/dolares` |
| `dolar-simple` | Dólar Oficial y Blue | `dolarapi.com/v1/dolares` |
| `conversor` | Conversor USD / EUR ↔ ARS | `dolarapi.com/v1/dolares` y `/cotizaciones/eur` |
| `cripto` | Criptomonedas (BTC, ETH, USDT) | `api.coingecko.com/api/v3/simple/price` |
| `economia` | Inflación y Riesgo País (AR) | `api.argentinadatos.com/v1/finanzas/indices/` |
| `clima` | Clima por Ciudad (estilo Facilweb) | Open-Meteo Geocoding + Forecast |
| `reloj` | Reloj Mundial por Ciudad | Open-Meteo Geocoding + `Intl.DateTimeFormat` |
| `efemerides` | Efemérides Latinas | Wikipedia REST `onthisday/events` |
| `feriados` | Próximos Feriados (Argentina) | `api.argentinadatos.com/v1/feriados/` |
| `salmo` | Salmo del Día (RVR1960) | `bolls.life` + respaldo local |
| `proverbio` | Proverbio del Día (1 al 31) | `bolls.life` + respaldo local |
| `promesas` | Caja de Promesas Bíblicas | Colección RVR1960 interactiva |
| `oracion` | Motivo de Oración del Día | Rotación diaria local |
| `culto` | Cuenta Regresiva al Próximo Culto | Reloj en vivo configurable |
| `lectura` | Lectura Bíblica del Día | Plan anual AT / Salmos / NT |
| `frase` | Frase del Día | Rotación diaria local |
| `horoscopo` | Horóscopo del Día (12 signos) | Generación diaria por signo y fecha |
| `radio` | Mini-Widget "Sonando Ahora" | `json.servidordeapp.net/{slug}.json` |
| `futbol` | Fútbol en Vivo y Posiciones | ESPN `scoreboard` y `standings` |
