# 🚀 Directivas SEO y Atribución en Widgets Embebibles — `widgets.radionube.online` → `www.radionube.online`

> **LECTURA OBLIGATORIA PARA AGENTES Y DESARROLLADORES**
> Todo nuevo widget o nueva sección HTML que se agregue en **Web-Widget** (`/home/adrian/Antigravity/Web-Widget`) debe respetar íntegramente las reglas de este documento para garantizar que cada widget instalado por radios y portales externos transfiera autoridad de marca, señales de entidad (*Entity SEO*) y tráfico atribuido hacia **`https://www.radionube.online`**, sin infringir las políticas de Google sobre *Widget Links*.

---

## 1. Dominios Canónicos Oficiales

1. **Dominio oficial del catálogo y servidor de scripts/iframes:**
   * ✅ **`https://widgets.radionube.online/`**
   * ❌ **PROHIBIDO** generar códigos copiables, enlaces canónicos o fallbacks en `embed.js` / `js/widgets.js` apuntando a `radionube-widgets.pages.dev` (salvo `http://localhost:PORT` cuando se prueba localmente).
2. **Dominio destino de todos los backlinks SEO y CTAs comerciales:**
   * ✅ **`https://www.radionube.online`** (siempre con `https://`, con `www.` y rutas limpias sin `.html`: `/`, `/webs`, `/radio-planes-de-streaming`, `/apps`).
   * ❌ **PROHIBIDO** enlazar a `radionube.online` sin `www` o terminar rutas en `.html`.

---

## 2. Arquitectura Técnica de la Micro-Firma SEO en Códigos Copiables

### 2.1. Por qué la firma va en el HTML plano (*Light DOM*) afuera del Shadow DOM y del `<iframe>`
* Un enlace colocado **dentro de un `<iframe>`** pertenece al documento `widgets.radionube.online`, **no** al sitio de la radio externa que lo embebe (transfiere cero autoridad del dominio externo).
* Un `<div class="rn-widget"></div>` vacío sin HTML interno no expone ningún `<a href>` en el código fuente estático (*Wave 1 HTML*) de la web externa.
* **Regla innegociable:** Tanto el botón **`📋 Copiar Script`** como el botón **`🖼️ iframe`** en `js/widgets.js` deben envolver el widget en `<div class="rn-widget-wrap">` e incluir debajo la micro-firma HTML generada por `construirFirmaSeoHtml(tipo, medium)`:

```html
<div class="rn-widget-wrap">
  <div class="rn-widget" data-vista="dolar"></div>
  <div style="text-align:right;font:500 11px/1.35 system-ui,-apple-system,sans-serif;margin-top:4px;opacity:.72;">
    <a href="https://www.radionube.online/webs?utm_source=rn_widgets&amp;utm_medium=embed_script&amp;utm_campaign=w_dolar" target="_blank" rel="noopener" title="RadioNube - Páginas Web y Streaming para Radios y Medios" style="color:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:4px;">
      <img src="https://cdnuploads.pages.dev/uploads/logos/radionube/radionube.png" alt="RadioNube" width="13" height="13" style="border-radius:3px;vertical-align:middle;">
      <span>RadioNube</span>
    </a>
  </div>
</div>
<script src="https://widgets.radionube.online/embed.js" async></script>
```

---

## 3. Reglas Anti-Penalización de Google (*Branded Widget Attribution*)

Para que el enlace sea **100% seguro, natural y valioso** aunque se instale en miles de radios o diarios que no son clientes:

1. **Anchor Text estrictamente de Marca (`RadioNube`):**
   * Mantener siempre el mini-isotipo oficial (`13×13 px`) con `alt="RadioNube"` + `<span>RadioNube</span>`.
   * ❌ **PROHIBIDO** poner *anchor texts* comerciales agresivos dentro del código copiable (ej. *"comprar streaming de radio barato"*, *"hosting para radios"*). Google (*SpamBrain*) penaliza o anula enlaces de widgets con keywords comerciales exactas masivas, pero premia las menciones y enlaces limpios de marca (*Branded Backlinks*).
   * El contexto semántico del servicio va en el atributo `title="..."` y en la URL destino seleccionada en `DESTINO_SEO_WIDGET`.
2. **Atributos `rel` y Visibilidad:**
   * Usar siempre **`target="_blank" rel="noopener"`** (**dofollow**, sin `nofollow`, sin `sponsored` y sin `noreferrer`, para preservar la cabecera HTTP `Referer`).
   * Mantener estética discreta pero **100% visible y legible** (`11px`, `color: inherit`, `opacity: .72`, adaptable automáticamente a fondos claros u oscuros). **Nunca** ocultar la firma con `display: none`, `opacity: 0` ni `font-size: 0`.

---

## 4. Mapa de Destinos Contextuales (`DESTINO_SEO_WIDGET` en `js/widgets.js`)

Cada vez que se cree un nuevo widget (`data-copiar="<clave>"`), se debe registrar su clave en el objeto `DESTINO_SEO_WIDGET` de `js/widgets.js` según la intención del público que instala ese widget:

| Categoría del Widget | Ruta Canónica en `www.radionube.online` | Razón Estratégica |
| :--- | :--- | :--- |
| **Economía, Dólar, Clima, Feriados, Efemérides y Deportes** | `/webs` | Son instalados principalmente por diarios digitales y portales de radios locales (público ideal para **FLASHnews**, **FACILWEB**, **Lacar** y **Zafiro**). |
| **Cristianos** *(Salmo, Proverbio, Promesas, Oración, Culto, Lectura)* | `/radio-planes-de-streaming` | Instalados por iglesias, ministerios y emisoras cristianas que buscan streaming 24/7 con AutoDJ. |
| **Reproductores / Metadatos de Radio** (`radio`) | `/apps` | Emisoras activas que buscan potenciar su audiencia móvil con Apps Android/iOS (CarPlay y Android Auto). |
| **Generales / Otros** *(Cripto, Reloj, Frase, Horóscopo)* | `/` | Refuerzo directo a la portada principal de marca `https://www.radionube.online/`. |

---

## 5. Taxonomía de Parámetros UTM y Detección del Dominio Externo

* **`utm_source=rn_widgets`** *(fijo para todo el ecosistema de widgets)*
* **`utm_medium`**:
  * `embed_script` → Clic en la firma de un widget insertado mediante `<script src=".../embed.js">`.
  * `embed_iframe` → Clic en la firma de un widget insertado mediante `<iframe>`.
  * `catalog_cta` / `catalog_footer` → Clics desde el catálogo público `https://widgets.radionube.online/`.
* **`utm_campaign=w_{clave}`** *(ej. `w_dolar`, `w_futbol-arg`, `w_salmo`)*.
* **`utm_content={hostname_externo}`** *(dinámico en clic)*: `vincularUtmHost()` en `embed.js` adjunta en el evento `mousedown` el dominio del sitio donde está instalado el widget (ej. `utm_content=radiociudad.com.ar`), manteniendo intacto el `href` estático para Googlebot y permitiendo identificar en analíticas qué emisoras externas generan tráfico.

---

## 6. Checklist Obligatorio al Crear un Nuevo Widget o Nueva Sección HTML

- [ ] Registrar el nuevo widget en `DESTINO_SEO_WIDGET` dentro de `js/widgets.js` apuntando a la ruta canónica adecuada de `https://www.radionube.online`.
- [ ] Verificar que al pulsar **`📋 Copiar Script`** y **`🖼️ iframe`** el portapapeles reciba `<div class="rn-widget-wrap">` con la micro-firma dofollow `RadioNube` + logo `13×13` (`alt="RadioNube"`) y URLs bajo `https://widgets.radionube.online/`.
- [ ] Si se crea una nueva página HTML de categoría (ej. `latam.html`):
  - [ ] Incluir `<title>`, `<meta name="description">`, `<link rel="canonical" href="https://widgets.radionube.online/nueva.html">`, Open Graph, encabezado `<h1>` y `<footer class="footer-catalogo">` (oculto en `body.modo-embed`).
  - [ ] Agregar la nueva URL a `sitemap.xml`.
