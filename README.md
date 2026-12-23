# Web-Widget

Catálogo de widgets en vivo **100% estáticos** (HTML + CSS + JavaScript puro) listos para embeber mediante `<iframe>` en cualquier sitio web y desplegar directamente en **Cloudflare Pages**.

🌐 **Producción:** https://widgets.radionube.online/

## Estructura por Secciones
- `index.html` (**Inicio**): Portada explicativa con acceso a las categorías y CTA a modelos completos.
- `generales.html` (**Generales**): Criptomonedas, Clima por Ciudad, Reloj Mundial, Efemérides, Frase del Día, Horóscopo y Radio en Vivo.
- `argentina.html` (**Argentina**): Cotización del Dólar, Dólar Oficial y Blue, Conversor USD/EUR ↔ ARS, Economía (Inflación y Riesgo País), Próximos Feriados y Quiniela en Vivo.
- `colombia.html` (**Colombia**): Dólar y Divisas, Conversor USD/EUR ↔ COP y Próximos Feriados.
- `chile.html` (**Chile**): Dólar y Divisas, Conversor USD/EUR ↔ CLP y Próximos Feriados.
- `uruguay.html` (**Uruguay**): Dólar, eBROU y Divisas, Conversor USD/EUR ↔ UYU y Próximos Feriados.
- `mexico.html` (**México**): Dólar en México, Conversor USD ↔ MXN, Próximos Días Festivos y Últimos Sismos en vivo.
- `deportes.html` (**Deportes**): Tarjetas individuales de Fútbol en vivo (Argentina, Colombia, Chile, Uruguay, México, Concachampions, Libertadores, Sudamericana, La Liga, Premier League, Champions League), NBA, Fórmula 1 y Tenis ATP.
- `cristiano.html` (**Cristiano**): Salmo del Día, Proverbio del Día, Caja de Promesas Bíblicas, Motivo de Oración, Cuenta Regresiva al Próximo Culto y Lectura Bíblica Anual.
- `css/style.css`, `js/widgets.js` y `embed.js`: Estilos, motor de widgets y cargador embebible por Script (Shadow DOM) o `<iframe>`.
- `SEO.md`: Directivas obligatorias de atribución SEO (*micro-firma dofollow `RadioNube`*), destinos contextuales hacia `https://www.radionube.online` y estructura de UTMs.

## Características
- **Navegación por secciones y anclas:** Barra superior fija con pestañas por sección y accesos rápidos a cada widget (se oculta automáticamente cuando está embebido).
- **Botón "📋 Copiar código":** Genera y copia al portapapeles el `<iframe>` exacto de cada widget con su configuración actual y URL de sección.
- **Compatibilidad de embeds:** Si un `<iframe>` apunta a `index.html?vista=<widget>` de otra sección, redirige automáticamente al HTML correspondiente.
- **Sin backend / Sin PHP:** Todas las consultas se realizan directo desde el navegador hacia APIs abiertas con CORS habilitado.

## Parámetros por URL
- `?vista=<nombre>`: Muestra un widget específico (`dolar`, `dolar-simple`, `conversor`, `cripto`, `economia`, `clima`, `clima-5d`, `reloj`, `efemerides`, `feriados`, `quiniela`, `salmo`, `proverbio`, `promesas`, `oracion`, `culto`, `lectura`, `frase`, `horoscopo`, `radio`, `futbol-arg`, `futbol-col`, `futbol-chi`, `futbol-uru`, `futbol-mex`, `futbol-concacaf`, `futbol-libertadores`, `futbol-sudamericana`, `futbol-laliga`, `futbol-premier`, `futbol-champions`, `nba`, `f1`, `tenis`, `dolar-co`, `conversor-co`, `feriados-co`, `dolar-cl`, `conversor-cl`, `feriados-cl`, `dolar-uy`, `conversor-uy`, `feriados-uy`, `dolar-mx`, `conversor-mx`, `feriados-mx`, `sismos-mx`).
- `?embed=1`: Oculta la barra superior, el encabezado de sección y los formularios de configuración.
- `?tema=oscuro`: Activa el modo oscuro.
- `?color=%232563EB`: Personaliza el color de acento.
- Parámetros específicos:
  - `clima` / `reloj`: `&ciudad=Londres`
  - `futbol`: `&liga=arg.1` (`conmebol.libertadores`, `esp.1`, `eng.1`, `uefa.champions`)
  - `horoscopo`: `&signo=aries`
  - `radio`: `&slug=radiomax`
  - `culto`: `&titulo=Culto%20Dominical&dia=0&hora=10:00`

## Despliegue en Cloudflare Pages
Subí directamente la carpeta `Web-Widget` a Cloudflare Pages o conectala desde GitHub sin comando de build (`Build command` vacío, `Output directory`: `/`).
