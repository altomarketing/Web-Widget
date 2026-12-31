(function () {
  "use strict";

  function init(root, opts) {
    root = root || document;
    opts = opts || null;
    var isDoc = (root === document);
    var params = new URLSearchParams(window.location.search);
    function getOpt(k) {
      if (opts && opts[k] != null && opts[k] !== "") return String(opts[k]);
      return isDoc ? params.get(k) : null;
    }

    var scopeEl = isDoc ? document.documentElement : (root.querySelector(".rn-scope") || root.host);
    var embedEl = isDoc ? document.body : scopeEl;

    var tema = getOpt("tema");
    if (tema === "oscuro" && scopeEl) {
      scopeEl.setAttribute("data-theme", "oscuro");
    }

    var color = getOpt("color");
    if (color && /^#[0-9a-fA-F]{3,8}$/.test(color) && scopeEl) {
      scopeEl.style.setProperty("--acento", color);
      scopeEl.style.setProperty("--acento-grad", color);
    }

    var vista = getOpt("vista") || "todo";
  if (vista === "futbol") {
    var mapaLigaVista = {
      "arg.1": "futbol-arg",
      "conmebol.libertadores": "futbol-libertadores",
      "conmebol.sudamericana": "futbol-sudamericana",
      "esp.1": "futbol-laliga",
      "eng.1": "futbol-premier",
      "uefa.champions": "futbol-champions"
    };
    vista = mapaLigaVista[getOpt("liga") || "arg.1"] || "futbol-arg";
  }

  var vistasMap = {
    dolar: "widget-dolar",
    "dolar-simple": "widget-dolar-simple",
    conversor: "widget-conversor",
    cripto: "widget-cripto",
    economia: "widget-economia",
    clima: "widget-clima",
    "clima-5d": "widget-clima-5d",
    reloj: "widget-reloj",
    efemerides: "widget-efemerides",
    feriados: "widget-feriados",
    quiniela: "widget-quiniela",
    salmo: "widget-salmo",
    proverbio: "widget-proverbio",
    promesas: "widget-promesas",
    oracion: "widget-oracion",
    culto: "widget-culto",
    lectura: "widget-lectura",
    frase: "widget-frase",
    horoscopo: "widget-horoscopo",
    radio: "widget-radio",
    "aire-uv": "widget-aire-uv",
    "sol-luna": "widget-sol-luna",
    "cumpleanos-hoy": "widget-cumpleanos-hoy",
    "celebraciones-hoy": "widget-celebraciones-hoy",
    "calculadora-edad": "widget-calculadora-edad",
    "conversor-global": "widget-conversor-global",
    suenos: "widget-suenos",
    whatsapp: "widget-whatsapp",
    "cuenta-regresiva": "widget-cuenta-regresiva",
    qr: "widget-qr",
    "plazo-fijo": "widget-plazo-fijo",
    emergencias: "widget-emergencias",
    "agenda-futbol": "widget-agenda-futbol",
    "trivia-biblica": "widget-trivia-biblica",
    himno: "widget-himno",
    "futbol-arg": "widget-futbol-arg",
    "futbol-libertadores": "widget-futbol-libertadores",
    "futbol-sudamericana": "widget-futbol-sudamericana",
    "futbol-laliga": "widget-futbol-laliga",
    "futbol-premier": "widget-futbol-premier",
    "futbol-champions": "widget-futbol-champions",
    "futbol-col": "widget-futbol-col",
    "futbol-chi": "widget-futbol-chi",
    "futbol-uru": "widget-futbol-uru",
    "futbol-mex": "widget-futbol-mex",
    "futbol-concacaf": "widget-futbol-concacaf",
    "futbol-per": "widget-futbol-per",
    "futbol-par": "widget-futbol-par",
    "futbol-ecu": "widget-futbol-ecu",
    "futbol-ita": "widget-futbol-ita",
    "futbol-ger": "widget-futbol-ger",
    "futbol-fra": "widget-futbol-fra",
    "dolar-co": "widget-dolar-co",
    "conversor-co": "widget-conversor-co",
    "feriados-co": "widget-feriados-co",
    "dolar-cl": "widget-dolar-cl",
    "conversor-cl": "widget-conversor-cl",
    "feriados-cl": "widget-feriados-cl",
    "dolar-uy": "widget-dolar-uy",
    "conversor-uy": "widget-conversor-uy",
    "feriados-uy": "widget-feriados-uy",
    "dolar-mx": "widget-dolar-mx",
    "conversor-mx": "widget-conversor-mx",
    "feriados-mx": "widget-feriados-mx",
    "sismos-mx": "widget-sismos-mx",
    "cambio-pe": "widget-cambio-pe",
    "feriados-pe": "widget-feriados-pe",
    "cambio-py": "widget-cambio-py",
    "feriados-py": "widget-feriados-py",
    "cambio-ec": "widget-cambio-ec",
    "feriados-ec": "widget-feriados-ec",
    "cambio-es": "widget-cambio-es",
    "feriados-es": "widget-feriados-es",
    nba: "widget-nba",
    f1: "widget-f1",
    tenis: "widget-tenis",
    nfl: "widget-nfl",
    ufc: "widget-ufc",
    animo: "widget-animo",
    devocional: "widget-devocional",
    biblia: "widget-biblia"
  };
  var vistaPagina = {
    dolar: "argentina.html",
    "dolar-simple": "argentina.html",
    conversor: "argentina.html",
    economia: "argentina.html",
    feriados: "argentina.html",
    quiniela: "argentina.html",
    salmo: "cristiano.html",
    proverbio: "cristiano.html",
    promesas: "cristiano.html",
    oracion: "cristiano.html",
    culto: "cristiano.html",
    lectura: "cristiano.html",
    cripto: "argentina.html",
    clima: "fechas-clima.html",
    "clima-5d": "fechas-clima.html",
    reloj: "fechas-clima.html",
    efemerides: "fechas-clima.html",
    frase: "generales.html",
    horoscopo: "generales.html",
    radio: "generales.html",
    "aire-uv": "fechas-clima.html",
    "sol-luna": "fechas-clima.html",
    "cumpleanos-hoy": "fechas-clima.html",
    "celebraciones-hoy": "fechas-clima.html",
    "calculadora-edad": "fechas-clima.html",
    "conversor-global": "generales.html",
    suenos: "generales.html",
    whatsapp: "generales.html",
    "cuenta-regresiva": "generales.html",
    qr: "generales.html",
    "plazo-fijo": "argentina.html",
    emergencias: "argentina.html",
    "agenda-futbol": "deportes.html",
    "trivia-biblica": "cristiano.html",
    himno: "cristiano.html",
    "futbol-arg": "deportes.html",
    "futbol-libertadores": "deportes.html",
    "futbol-sudamericana": "deportes.html",
    "futbol-laliga": "deportes.html",
    "futbol-premier": "deportes.html",
    "futbol-champions": "deportes.html",
    "futbol-col": "deportes.html",
    "futbol-chi": "deportes.html",
    "futbol-uru": "deportes.html",
    "futbol-mex": "deportes.html",
    "futbol-concacaf": "deportes.html",
    "futbol-per": "deportes.html",
    "futbol-par": "deportes.html",
    "futbol-ecu": "deportes.html",
    "futbol-ita": "deportes.html",
    "futbol-ger": "deportes.html",
    "futbol-fra": "deportes.html",
    "dolar-co": "colombia.html",
    "conversor-co": "colombia.html",
    "feriados-co": "colombia.html",
    "dolar-cl": "chile.html",
    "conversor-cl": "chile.html",
    "feriados-cl": "chile.html",
    "dolar-uy": "uruguay.html",
    "conversor-uy": "uruguay.html",
    "feriados-uy": "uruguay.html",
    "dolar-mx": "mexico.html",
    "conversor-mx": "mexico.html",
    "feriados-mx": "mexico.html",
    "sismos-mx": "mexico.html",
    "cambio-pe": "peru.html",
    "feriados-pe": "peru.html",
    "cambio-py": "paraguay.html",
    "feriados-py": "paraguay.html",
    "cambio-ec": "ecuador.html",
    "feriados-ec": "ecuador.html",
    "cambio-es": "espana.html",
    "feriados-es": "espana.html",
    nba: "deportes.html",
    f1: "deportes.html",
    tenis: "deportes.html",
    nfl: "deportes.html",
    ufc: "deportes.html",
    animo: "cristiano.html",
    devocional: "cristiano.html",
    biblia: "cristiano.html"
  };

  if (vista !== "todo") {
    var targetId = vistasMap[vista];
    if (isDoc && targetId && !root.getElementById(targetId) && vistaPagina[vista]) {
      window.location.replace(vistaPagina[vista] + window.location.search);
      return;
    }
    Object.keys(vistasMap).forEach(function (k) {
      var el = root.getElementById(vistasMap[k]);
      if (el) el.hidden = vista !== k;
    });
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ===== Dólar Argentina =====
  function renderTarjetasDolar(lista) {
    return lista.map(function (d) {
      var compra = d.compra != null ? "$" + Number(d.compra).toLocaleString("es-AR") : "-";
      var venta = d.venta != null ? "$" + Number(d.venta).toLocaleString("es-AR") : "-";
      return '<div class="dolar-card">' +
        '<div class="dolar-nombre">' + esc(d.nombre || d.casa) + '</div>' +
        '<div class="dolar-valores">' +
          '<div class="dolar-col"><span>Compra</span><strong>' + esc(compra) + '</strong></div>' +
          '<div class="dolar-col"><span>Venta</span><strong>' + esc(venta) + '</strong></div>' +
        '</div>' +
      '</div>';
    }).join("");
  }

  function cargarDolar() {
    if (vista !== "todo" && vista !== "dolar" && vista !== "dolar-simple") return;
    var cont = root.getElementById("dolar-contenido");
    var meta = root.getElementById("dolar-fecha");
    var contSimple = root.getElementById("dolar-simple-contenido");
    var metaSimple = root.getElementById("dolar-simple-fecha");

    fetch("https://dolarapi.com/v1/dolares")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (lista) {
        if (!Array.isArray(lista) || !lista.length) throw new Error("Sin datos");
        var casas = ["oficial", "blue", "bolsa", "contadoconliqui", "tarjeta", "cripto"];
        var filtrados = lista.filter(function (d) { return casas.indexOf(d.casa) !== -1; });
        if (!filtrados.length) filtrados = lista.slice(0, 6);

        var simples = lista.filter(function (d) { return d.casa === "oficial" || d.casa === "blue"; });

        if (cont) cont.innerHTML = renderTarjetasDolar(filtrados);
        if (contSimple) contSimple.innerHTML = renderTarjetasDolar(simples);

        if (filtrados[0] && filtrados[0].fechaActualizacion) {
          var f = new Date(filtrados[0].fechaActualizacion);
          if (!isNaN(f.getTime())) {
            var hora = "Actualizado " + f.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
            if (meta) meta.textContent = hora;
            if (metaSimple) metaSimple.textContent = hora;
          }
        }
      })
      .catch(function () {
        if (meta) meta.textContent = "";
        if (metaSimple) metaSimple.textContent = "";
        if (cont) cont.innerHTML = '<div class="estado">No se pudieron cargar las cotizaciones.</div>';
        if (contSimple) contSimple.innerHTML = '<div class="estado">No se pudieron cargar las cotizaciones.</div>';
      });
  }

  // ===== Clima por Ciudad (Estilo Facilweb) =====
  var ciudadActual = getOpt("ciudad") || "Buenos Aires";
  var inputCiudad = root.getElementById("input-ciudad");
  if (inputCiudad) inputCiudad.value = ciudadActual;

  function iconoClima(code, isDay) {
    if (code === 0) return isDay ? "☀️" : "🌙";
    if (code === 1 || code === 2) return isDay ? "⛅" : "☁️";
    if (code === 3) return "☁️";
    if (code === 45 || code === 48) return "🌫️";
    if (code >= 51 && code <= 57) return "🌦️";
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "🌧️";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "❄️";
    if (code >= 95 && code <= 99) return "⛈️";
    return "🌡️";
  }

  function cargarClimaCiudad(nombre) {
    if (vista !== "todo" && vista !== "clima") return;
    var q = String(nombre || "").trim();
    if (!q) return;

    var cont = root.getElementById("clima-resultado");
    var meta = root.getElementById("clima-meta");
    cont.innerHTML = '<div class="estado">Buscando clima de ' + esc(q) + '...</div>';

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=es&format=json")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (geo) {
        var lugar = geo && geo.results && geo.results[0];
        if (!lugar) throw new Error("NO_FOUND");
        ciudadActual = lugar.name || q;
        meta.textContent = [lugar.name, lugar.country].filter(Boolean).join(", ");

        return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + encodeURIComponent(lugar.latitude) +
          "&longitude=" + encodeURIComponent(lugar.longitude) +
          "&current=temperature_2m,weather_code,is_day&timezone=auto")
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
          .then(function (clima) {
            var cur = clima && clima.current;
            if (!cur || typeof cur.temperature_2m !== "number") throw new Error("Sin clima");
            var icono = iconoClima(cur.weather_code, cur.is_day !== 0);
            var temp = Math.round(cur.temperature_2m) + "°C";

            cont.innerHTML = '<div class="badge-clima">' +
              '<div class="clima-fila-top"><span>' + esc(icono) + '</span><span>' + esc(temp) + '</span></div>' +
              '<div class="clima-fila-ciudad"><span class="clima-track">' +
                '<span class="clima-item">' + esc(ciudadActual) + '</span>' +
                '<span class="clima-item" aria-hidden="true">' + esc(ciudadActual) + '</span>' +
              '</span></div>' +
            '</div>';
          });
      })
      .catch(function (err) {
        meta.textContent = "";
        cont.innerHTML = err && err.message === "NO_FOUND"
          ? '<div class="estado">No encontramos esa ciudad. Probá con otro nombre (ej: Buenos Aires, Londres).</div>'
          : '<div class="estado">No se pudo cargar el clima.</div>';
      });
  }

  var formClima = root.getElementById("form-clima");
  if (formClima) {
    formClima.addEventListener("submit", function (e) {
      e.preventDefault();
      cargarClimaCiudad(inputCiudad.value);
    });
  }

  // ===== Clima Próximos 5 Días =====
  var clima5dCiudadActual = getOpt("ciudad") || "Buenos Aires";
  var inputCiudad5d = root.getElementById("input-ciudad-5d");
  if (inputCiudad5d) inputCiudad5d.value = clima5dCiudadActual;

  function cargarClima5Dias(nombre) {
    if (vista !== "todo" && vista !== "clima-5d") return;
    var q = String(nombre || "").trim();
    if (!q) return;

    var cont = root.getElementById("clima5d-resultado");
    var meta = root.getElementById("clima5d-meta");
    if (!cont) return;
    cont.innerHTML = '<div class="estado">Buscando pronóstico de ' + esc(q) + '...</div>';

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=es&format=json")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (geo) {
        var lugar = geo && geo.results && geo.results[0];
        if (!lugar) throw new Error("NO_FOUND");
        clima5dCiudadActual = lugar.name || q;
        if (meta) meta.textContent = [lugar.name, lugar.country].filter(Boolean).join(", ");

        return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + encodeURIComponent(lugar.latitude) +
          "&longitude=" + encodeURIComponent(lugar.longitude) +
          "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&timezone=auto")
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
          .then(function (clima) {
            var d = clima && clima.daily;
            if (!d || !Array.isArray(d.time) || !d.time.length) throw new Error("Sin datos");

            cont.innerHTML = d.time.map(function (fechaStr, idx) {
              var f = new Date(fechaStr + "T12:00:00");
              var diaLabel = idx === 0 ? "Hoy" : f.toLocaleDateString("es-AR", { weekday: "short", day: "numeric" });
              var ico = iconoClima(d.weather_code[idx], true);
              var tMax = Math.round(d.temperature_2m_max[idx]);
              var tMin = Math.round(d.temperature_2m_min[idx]);
              var lluvia = d.precipitation_probability_max && d.precipitation_probability_max[idx];
              return '<div class="dolar-card">' +
                '<div class="dolar-nombre" style="text-transform:capitalize;">' + esc(ico + " " + diaLabel) + '</div>' +
                '<div class="dolar-valores">' +
                  '<div class="dolar-col"><span>Mín / Máx</span><strong>' + tMin + '° / ' + tMax + '°</strong></div>' +
                  (lluvia != null ? '<div class="dolar-col"><span>Lluvia</span><strong>💧 ' + lluvia + '%</strong></div>' : '') +
                '</div>' +
              '</div>';
            }).join("");
          });
      })
      .catch(function (err) {
        if (meta) meta.textContent = "";
        cont.innerHTML = err && err.message === "NO_FOUND"
          ? '<div class="estado">No encontramos esa ciudad. Probá con otro nombre (ej: Buenos Aires, Madrid).</div>'
          : '<div class="estado">No se pudo cargar el pronóstico de 5 días.</div>';
      });
  }

  var formClima5d = root.getElementById("form-clima-5d");
  if (formClima5d) {
    formClima5d.addEventListener("submit", function (e) {
      e.preventDefault();
      cargarClima5Dias(inputCiudad5d.value);
    });
  }

  // ===== Fútbol: Partidos y Posiciones =====
  function textoEstado(status, dateStr) {
    var tipo = status && status.type ? status.type : {};
    if (tipo.state === "in") {
      return '<span class="badge-vivo">EN VIVO ' + esc(status.displayClock || "") + '</span>';
    }
    if (tipo.state === "post") {
      return '<span>' + (tipo.name === "STATUS_FINAL_PEN" ? "Final (Pen.)" : "Finalizado") + '</span>';
    }
    var f = new Date(dateStr);
    if (!isNaN(f.getTime())) {
      return '<span>' + f.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" }) + " · " +
        f.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }) + '</span>';
    }
    return '<span>Programado</span>';
  }

  function cargarPartidos(liga, cont, deporte) {
    if (!cont) return;
    var sport = deporte || "soccer";
    cont.innerHTML = '<div class="estado">Cargando partidos...</div>';

    fetch("https://site.api.espn.com/apis/site/v2/sports/" + sport + "/" + encodeURIComponent(liga) + "/scoreboard")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var eventos = (data && data.events) || [];
        if (!eventos.length) {
          cont.innerHTML = '<div class="estado">No hay partidos programados para hoy en esta liga.</div>';
          return;
        }

        var html = '<div class="grilla-partidos">' + eventos.map(function (ev) {
          var comp = (ev.competitions && ev.competitions[0]) || {};
          var equipos = comp.competitors || [];
          var local = equipos.find(function (c) { return c.homeAway === "home"; }) || equipos[0] || {};
          var visita = equipos.find(function (c) { return c.homeAway === "away"; }) || equipos[1] || {};
          var iniciado = ev.status && ev.status.type && ev.status.type.state !== "pre";

          function fila(eq) {
            var t = eq.team || {};
            var logo = t.logo ? '<img src="' + esc(t.logo) + '" alt="" loading="lazy">' : "";
            var cls = eq.winner ? "equipo-nombre ganador" : "equipo-nombre";
            var gol = iniciado ? esc(eq.score != null ? eq.score : "0") : "-";
            return '<div class="equipo-fila">' +
              '<div class="equipo-info">' + logo + '<span class="' + cls + '">' + esc(t.shortDisplayName || t.displayName || "Equipo") + '</span></div>' +
              '<span class="equipo-gol">' + gol + '</span>' +
            '</div>';
          }

          return '<article class="partido">' +
            '<div class="partido-estado">' + textoEstado(ev.status, ev.date) + '</div>' +
            fila(local) +
            fila(visita) +
          '</article>';
        }).join("") + '</div>';

        cont.innerHTML = html;
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudieron cargar los partidos.</div>';
      });
  }

  function statVal(stats, name) {
    var s = (stats || []).find(function (x) { return x.name === name; });
    return s && s.displayValue != null ? s.displayValue : "0";
  }

  function cargarTabla(liga, cont, deporte) {
    if (!cont) return;
    var sport = deporte || "soccer";
    cont.innerHTML = '<div class="estado">Cargando tabla de posiciones...</div>';

    fetch("https://site.api.espn.com/apis/v2/sports/" + sport + "/" + encodeURIComponent(liga) + "/standings")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var grupos = (data && data.children) || [];
        if (!grupos.length && data && data.standings) grupos = [data];
        if (!grupos.length) {
          cont.innerHTML = '<div class="estado">Tabla de posiciones no disponible para esta liga.</div>';
          return;
        }

        var esBasket = sport === "basketball";
        var html = '<div class="grupos-tabla">' + grupos.map(function (g) {
          var entries = ((g.standings && g.standings.entries) || []).slice().sort(function (a, b) {
            return Number(statVal(a.stats, "rank") || statVal(a.stats, "playoffSeed")) -
              Number(statVal(b.stats, "rank") || statVal(b.stats, "playoffSeed"));
          });

          var filas = entries.map(function (e, idx) {
            var t = e.team || {};
            var logo = t.logos && t.logos[0] && t.logos[0].href
              ? '<img src="' + esc(t.logos[0].href) + '" alt="" loading="lazy">' : "";
            var pos = (esBasket ? statVal(e.stats, "playoffSeed") : statVal(e.stats, "rank")) || (idx + 1);
            if (pos === "0") pos = idx + 1;
            if (esBasket) {
              return '<tr>' +
                '<td>' + esc(pos) + '</td>' +
                '<td class="col-equipo"><div class="tabla-equipo">' + logo + '<span>' + esc(t.shortDisplayName || t.displayName) + '</span></div></td>' +
                '<td class="pts">' + esc(statVal(e.stats, "wins")) + '</td>' +
                '<td>' + esc(statVal(e.stats, "losses")) + '</td>' +
                '<td>' + esc(statVal(e.stats, "winPercent")) + '</td>' +
              '</tr>';
            }
            return '<tr>' +
              '<td>' + esc(pos) + '</td>' +
              '<td class="col-equipo"><div class="tabla-equipo">' + logo + '<span>' + esc(t.shortDisplayName || t.displayName) + '</span></div></td>' +
              '<td class="pts">' + esc(statVal(e.stats, "points")) + '</td>' +
              '<td>' + esc(statVal(e.stats, "gamesPlayed")) + '</td>' +
              '<td>' + esc(statVal(e.stats, "wins")) + '</td>' +
              '<td>' + esc(statVal(e.stats, "ties")) + '</td>' +
              '<td>' + esc(statVal(e.stats, "losses")) + '</td>' +
              '<td>' + esc(statVal(e.stats, "pointDifferential")) + '</td>' +
            '</tr>';
          }).join("");

          var thead = esBasket
            ? '<thead><tr><th>#</th><th class="col-equipo">Equipo</th><th>G</th><th>P</th><th>%</th></tr></thead>'
            : '<thead><tr><th>#</th><th class="col-equipo">Equipo</th><th>Pts</th><th>PJ</th><th>G</th><th>E</th><th>P</th><th>DG</th></tr></thead>';

          return '<div>' +
            (g.name ? '<div class="grupo-titulo">' + esc(g.name) + '</div>' : '') +
            '<div class="tabla-wrap"><table>' + thead + '<tbody>' + filas + '</tbody></table></div>' +
          '</div>';
        }).join("") + '</div>';

        cont.innerHTML = html;
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudo cargar la tabla de posiciones.</div>';
      });
  }

  function inicializarTabsWidget(widgetEl) {
    if (!widgetEl) return;
    var btns = widgetEl.querySelectorAll(".tab-btn");
    var panelPartidos = widgetEl.querySelector(".futbol-partidos") || widgetEl.querySelector("#nba-partidos");
    var panelTabla = widgetEl.querySelector(".futbol-tabla") || widgetEl.querySelector("#nba-tabla");
    [].forEach.call(btns, function (btn) {
      btn.addEventListener("click", function () {
        [].forEach.call(btns, function (b) { b.classList.remove("activo"); });
        btn.classList.add("activo");
        var tab = btn.getAttribute("data-tab");
        if (tab === "tabla") {
          if (panelPartidos) panelPartidos.hidden = true;
          if (panelTabla) panelTabla.hidden = false;
        } else {
          if (panelPartidos) panelPartidos.hidden = false;
          if (panelTabla) panelTabla.hidden = true;
        }
      });
    });
  }

  // Ocultar botones de copiar si ya está embebido en un iframe
  if ((opts && opts.embed) || (isDoc && (params.get("embed") === "1" || window.self !== window.top))) {
    if (embedEl) embedEl.classList.add("modo-embed");
  }

  function copiarAlPortapapeles(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(texto).catch(function () { return copiarFallback(texto); });
    }
    return copiarFallback(texto);
  }

  function copiarFallback(texto) {
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  function construirOpciones(tipo) {
    var o = { vista: tipo };
    if (tipo === "futbol") o.liga = ligaActual;
    if (tipo === "clima") o.ciudad = ciudadActual;
    if (tipo === "clima-5d") o.ciudad = clima5dCiudadActual;
    if (tipo === "aire-uv") o.ciudad = aireCiudadActual;
    if (tipo === "sol-luna") o.ciudad = solCiudadActual;
    if (tipo === "reloj") o.ciudad = relojCiudadActual;
    if (tipo === "horoscopo") o.signo = signoActual;
    if (tipo === "radio") o.slug = radioSlugActual;
    if (tipo === "quiniela") o.juris = quinielaJurisActual;
    if (tipo === "whatsapp") {
      o.tel = waTelActual;
      o.msg = waMsgActual;
      o.btn = waBtnActual;
    }
    if (tipo === "animo") o.animo = animoActual;
    if (tipo === "biblia") {
      o.libro = bibliaLibroActual;
      o.cap = bibliaCapActual;
    }
    if (tipo === "cuenta-regresiva") {
      o.titulo = eventoTituloActual;
      o.fecha = eventoFechaActual;
    }
    if (tipo === "qr") o.texto = qrTextoActual;
    if (tipo === "culto") {
      o.titulo = cultoTituloActual;
      o.dia = String(cultoDiaActual);
      o.hora = cultoHoraActual;
    }
    if (tema === "oscuro") o.tema = "oscuro";
    if (color && /^#[0-9a-fA-F]{3,8}$/.test(color)) o.color = color;
    return o;
  }

  function feedbackCopiar(btn, textoOriginal) {
    btn.classList.add("copiado");
    btn.textContent = "✅ ¡Copiado!";
    setTimeout(function () {
      btn.classList.remove("copiado");
      btn.textContent = textoOriginal;
    }, 2500);
  }

  var isLocalOrigin = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  var originPublico = isLocalOrigin ? window.location.origin : "https://widgets.radionube.online";
  var dirBase = originPublico + window.location.pathname.replace(/\/[^/]*$/, "/");

  var DESTINO_SEO_WIDGET = {
    dolar: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "dolar-simple": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    conversor: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    economia: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    feriados: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    quiniela: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    clima: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "clima-5d": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "aire-uv": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "sol-luna": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "cumpleanos-hoy": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "celebraciones-hoy": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "calculadora-edad": { path: "/", title: "RadioNube - Streaming, Apps y Páginas Web para Radios" },
    "conversor-global": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    suenos: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    whatsapp: { path: "/apps", title: "RadioNube - Apps Móviles y Streaming para Radios Online" },
    "cuenta-regresiva": { path: "/", title: "RadioNube - Streaming, Apps y Páginas Web para Radios" },
    qr: { path: "/", title: "RadioNube - Streaming, Apps y Páginas Web para Radios" },
    "plazo-fijo": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    emergencias: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "agenda-futbol": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "trivia-biblica": { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    himno: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    efemerides: { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios y Medios" },
    "futbol-arg": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-libertadores": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-sudamericana": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-laliga": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-premier": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-champions": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-col": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-chi": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-uru": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-mex": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-concacaf": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-per": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-par": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-ecu": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-ita": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-ger": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "futbol-fra": { path: "/webs", title: "RadioNube - Portales Deportivos y Streaming para Radios" },
    "dolar-co": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Colombia" },
    "conversor-co": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Colombia" },
    "feriados-co": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Colombia" },
    "dolar-cl": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Chile" },
    "conversor-cl": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Chile" },
    "feriados-cl": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Chile" },
    "dolar-uy": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Uruguay" },
    "conversor-uy": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Uruguay" },
    "feriados-uy": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Uruguay" },
    "dolar-mx": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de México" },
    "conversor-mx": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de México" },
    "feriados-mx": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de México" },
    "sismos-mx": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de México" },
    "cambio-pe": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Perú" },
    "feriados-pe": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Perú" },
    "cambio-py": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Paraguay" },
    "feriados-py": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Paraguay" },
    "cambio-ec": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Ecuador" },
    "feriados-ec": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de Ecuador" },
    "cambio-es": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de España" },
    "feriados-es": { path: "/webs", title: "RadioNube - Páginas Web y Streaming para Radios de España" },
    nba: { path: "/webs", title: "RadioNube - Portales y Páginas Web para Radios" },
    f1: { path: "/webs", title: "RadioNube - Portales y Páginas Web para Radios" },
    tenis: { path: "/webs", title: "RadioNube - Portales y Páginas Web para Radios" },
    nfl: { path: "/webs", title: "RadioNube - Portales y Páginas Web para Radios" },
    ufc: { path: "/webs", title: "RadioNube - Portales y Páginas Web para Radios" },
    salmo: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    proverbio: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    promesas: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    oracion: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    culto: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    lectura: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    animo: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    devocional: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    biblia: { path: "/radio-planes-de-streaming", title: "RadioNube - Streaming HD y AutoDJ 24/7 para Radios e Iglesias" },
    radio: { path: "/apps", title: "RadioNube - Apps Móviles y Streaming para Radios Online" }
  };

  function construirFirmaSeoHtml(tipo, medium) {
    var cfg = DESTINO_SEO_WIDGET[tipo] || {
      path: "/",
      title: "RadioNube - Streaming, Apps y Páginas Web para Radios"
    };
    var camp = "w_" + String(tipo || "general").replace(/[^a-z0-9_-]/gi, "").toLowerCase();
    var href = "https://www.radionube.online" + cfg.path +
      "?utm_source=rn_widgets&amp;utm_medium=" + esc(medium) +
      "&amp;utm_campaign=" + esc(camp);
    return (
      '<div style="text-align:right;font:500 11px/1.35 system-ui,-apple-system,sans-serif;margin-top:4px;opacity:.72;">' +
      '<a href="' + href + '" target="_blank" rel="noopener" title="' + esc(cfg.title) + '" style="color:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:4px;">' +
      '<img src="https://cdnuploads.pages.dev/uploads/logos/radionube/radionube.png" alt="RadioNube" width="13" height="13" style="border-radius:3px;vertical-align:middle;">' +
      '<span>RadioNube</span>' +
      '</a>' +
      '</div>'
    );
  }

  [].forEach.call(root.querySelectorAll(".btn-copiar"), function (btn) {
    var tipo = btn.getAttribute("data-copiar");
    btn.textContent = "📋 Copiar Script";
    btn.title = "Recomendado: altura automática fluida sin scroll";

    var btnIframe = document.createElement("button");
    btnIframe.type = "button";
    btnIframe.className = "btn-copiar";
    btnIframe.textContent = "🖼️ iframe";
    btnIframe.title = "Alternativa clásica compatible con cualquier editor";
    if (btn.parentNode) btn.parentNode.insertBefore(btnIframe, btn.nextSibling);

    btn.addEventListener("click", function () {
      var o = construirOpciones(tipo);
      var attrs = Object.keys(o).map(function (k) {
        return ' data-' + k + '="' + esc(o[k]) + '"';
      }).join("");
      var firma = construirFirmaSeoHtml(tipo, "embed_script");
      var codigo =
        '<div class="rn-widget-wrap">' +
        '<div class="rn-widget"' + attrs + '></div>' +
        firma +
        '</div>' +
        '<script src="' + dirBase + 'embed.js" async><\/script>';
      copiarAlPortapapeles(codigo).then(function () {
        feedbackCopiar(btn, "📋 Copiar Script");
      });
    });

    btnIframe.addEventListener("click", function () {
      var o = construirOpciones(tipo);
      var q = new URLSearchParams();
      Object.keys(o).forEach(function (k) { q.set(k, o[k]); });
      q.set("embed", "1");

      var paginaDestino = vistaPagina[o.vista] || window.location.pathname.replace(/^\//, "") || "index.html";
      var url = dirBase + paginaDestino + "?" + q.toString().replace(/&/g, "&amp;");
      var altos = {
        dolar: "260px", "dolar-simple": "185px", conversor: "260px",
        cripto: "200px", economia: "190px", clima: "155px", "clima-5d": "240px", reloj: "210px",
        efemerides: "360px", feriados: "340px", quiniela: "440px", salmo: "230px",
        proverbio: "230px", promesas: "240px", oracion: "230px",
        culto: "210px", lectura: "220px", frase: "210px",
        horoscopo: "310px", radio: "180px",
        "aire-uv": "220px", "sol-luna": "220px",
        "cumpleanos-hoy": "360px", "celebraciones-hoy": "340px", "calculadora-edad": "230px", "conversor-global": "300px",
        suenos: "340px", whatsapp: "150px",
        "cuenta-regresiva": "210px", qr: "270px",
        "plazo-fijo": "300px", emergencias: "240px", "agenda-futbol": "420px",
        "trivia-biblica": "290px", himno: "320px",
        "futbol-arg": "520px", "futbol-libertadores": "520px",
        "futbol-sudamericana": "520px", "futbol-laliga": "520px",
        "futbol-premier": "520px", "futbol-champions": "520px",
        "futbol-col": "520px", "futbol-chi": "520px", "futbol-uru": "520px",
        "futbol-mex": "520px", "futbol-concacaf": "520px",
        "futbol-per": "520px", "futbol-par": "520px", "futbol-ecu": "520px",
        "futbol-ita": "520px", "futbol-ger": "520px", "futbol-fra": "520px",
        "dolar-co": "260px", "conversor-co": "250px", "feriados-co": "340px",
        "dolar-cl": "260px", "conversor-cl": "250px", "feriados-cl": "340px",
        "dolar-uy": "260px", "conversor-uy": "250px", "feriados-uy": "340px",
        "dolar-mx": "200px", "conversor-mx": "250px", "feriados-mx": "340px", "sismos-mx": "360px",
        "cambio-pe": "240px", "feriados-pe": "340px",
        "cambio-py": "240px", "feriados-py": "340px",
        "cambio-ec": "240px", "feriados-ec": "340px",
        "cambio-es": "240px", "feriados-es": "340px",
        nba: "520px", f1: "340px", tenis: "360px", nfl: "520px", ufc: "340px",
        animo: "240px", devocional: "280px", biblia: "380px"
      };
      var alto = altos[tipo] || "400px";
      var firma = construirFirmaSeoHtml(tipo, "embed_iframe");
      var codigo =
        '<div class="rn-widget-wrap">' +
        '<iframe src="' + url + '" style="width:100%;height:' + alto + ';border:0;border-radius:16px;display:block;" loading="lazy" title="Widget en vivo RadioNube"></iframe>' +
        firma +
        '</div>';

      copiarAlPortapapeles(codigo).then(function () {
        feedbackCopiar(btnIframe, "🖼️ iframe");
      });
    });
  });

  // ===== Salmo del Día (Cristiano · Reina-Valera 1960 via bolls.life + respaldo local) =====
  var SALMOS_DIA = [
    { cap: 23, v: [1, 2, 3], texto: "Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará. Confortará mi alma; me guiará por sendas de justicia por amor de su nombre." },
    { cap: 91, v: [1, 2], texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré." },
    { cap: 121, v: [1, 2], texto: "Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene de Jehová, que hizo los cielos y la tierra." },
    { cap: 27, v: [1], texto: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?" },
    { cap: 46, v: [1, 2], texto: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones. Por tanto, no temeremos, aunque la tierra sea removida, y se traspasen los montes al corazón del mar." },
    { cap: 100, v: [1, 2, 3], texto: "Cantad alegres a Dios, habitantes de toda la tierra. Servid a Jehová con alegría; venid ante su presencia con regocijo. Reconoced que Jehová es Dios; él nos hizo, y no nosotros a nosotros mismos; pueblo suyo somos, y ovejas de su prado." },
    { cap: 118, v: [24], texto: "Este es el día que hizo Jehová; nos gozaremos y alegraremos en él." },
    { cap: 139, v: [14], texto: "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien." },
    { cap: 37, v: [4, 5], texto: "Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón. Encomienda a Jehová tu camino, y confía en él; y él hará." },
    { cap: 1, v: [1, 2], texto: "Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado; sino que en la ley de Jehová está su delicia, y en su ley medita de día y de noche." },
    { cap: 19, v: [1], texto: "Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos." },
    { cap: 34, v: [8], texto: "Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él." },
    { cap: 103, v: [1, 2], texto: "Bendice, alma mía, a Jehová, y bendiga todo mi ser su santo nombre. Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios." },
    { cap: 145, v: [18], texto: "Cercano está Jehová a todos los que le invocan, a todos los que le invocan de veras." },
    { cap: 40, v: [1, 2], texto: "Pacientemente esperé a Jehová, y se inclinó a mí, y oyó mi clamor. Y me hizo sacar del pozo de la desesperación, del lodo cenagoso; puso mis pies sobre peña, y enderezó mis pasos." },
    { cap: 62, v: [1, 2], texto: "En Dios solamente está acallada mi alma; de él viene mi salvación. El solamente es mi roca y mi salvación; es mi refugio, no resbalaré mucho." },
    { cap: 84, v: [11], texto: "Porque sol y escudo es Jehová Dios; gracia y gloria dará Jehová. No quitará el bien a los que andan en integridad." },
    { cap: 119, v: [105], texto: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino." },
    { cap: 126, v: [5, 6], texto: "Los que sembraron con lágrimas, con regocijo segarán. Irá andando y llorando el que lleva la preciosa semilla; mas volverá a venir con regocijo, trayendo sus gavillas." },
    { cap: 138, v: [8], texto: "Jehová cumplirá su propósito en mí; tu misericordia, oh Jehová, es para siempre; no desampares la obra de tus manos." },
    { cap: 147, v: [3], texto: "El sana a los quebrantados de corazón, y venda sus heridas." },
    { cap: 16, v: [11], texto: "Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozo; delicias a tu diestra para siempre." },
    { cap: 30, v: [5], texto: "Porque un momento será su ira, pero su favor dura toda la vida. Por la noche durará el lloro, y a la mañana vendrá la alegría." },
    { cap: 150, v: [6], texto: "Todo lo que respira alabe a JAH. Aleluya." }
  ];

  function diaDelAnio() {
    var hoy = new Date();
    var inicio = new Date(hoy.getFullYear(), 0, 0);
    return Math.floor((hoy - inicio) / 86400000);
  }

  function limpiarHtml(txt) {
    return String(txt || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  }

  function cargarSalmo() {
    if (vista !== "todo" && vista !== "salmo") return;
    var cont = root.getElementById("salmo-contenido");
    var meta = root.getElementById("salmo-fecha");
    var hoy = new Date();
    meta.textContent = hoy.toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    var sel = SALMOS_DIA[diaDelAnio() % SALMOS_DIA.length];
    var rango = sel.v.length > 1 ? sel.v[0] + "-" + sel.v[sel.v.length - 1] : String(sel.v[0]);

    function pintarSalmo(texto) {
      cont.innerHTML =
        '<blockquote class="salmo-cita">“' + esc(texto) + '”</blockquote>' +
        '<div class="salmo-ref">Salmo ' + esc(sel.cap + ":" + rango) + ' · Reina-Valera 1960</div>';
    }

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4500) : null;

    fetch("https://bolls.life/get-text/RV1960/19/" + sel.cap + "/", ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (versos) {
        if (timer) clearTimeout(timer);
        if (!Array.isArray(versos) || !versos.length) throw new Error("Sin datos");
        var elegidos = versos.filter(function (x) { return sel.v.indexOf(x.verse) !== -1; });
        if (!elegidos.length) elegidos = versos.slice(0, 2);
        pintarSalmo(elegidos.map(function (x) { return limpiarHtml(x.text); }).join(" "));
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        pintarSalmo(sel.texto);
      });
  }

  // ===== Horóscopo del Día =====
  var signoActual = getOpt("signo") || "aries";
  var selectSigno = root.getElementById("select-signo");
  if (selectSigno) {
    if ([].some.call(selectSigno.options, function (o) { return o.value === signoActual; })) {
      selectSigno.value = signoActual;
    } else {
      signoActual = "aries";
    }
  }

  var HOROSCOPO_DATA = {
    general: [
      "Jornada ideal para ordenar prioridades y avanzar con paso firme en tus proyectos pendientes.",
      "La energía del día favorece las conversaciones sinceras y los acuerdos claros.",
      "Conviene tomarse un respiro antes de decidir; tu intuición te marcará el mejor camino.",
      "Buen momento para animarte a probar una idea nueva sin miedo al qué dirán.",
      "Un detalle inesperado puede alegrarte la tarde y abrirte una nueva oportunidad.",
      "Tu constancia empieza a dar frutos; mantené el foco en lo que realmente importa.",
      "Día propicio para cerrar etapas y hacer espacio a nuevas metas personales."
    ],
    amor: [
      "Escuchar con atención fortalecerá tus vínculos.",
      "Un gesto simple vale más que mil palabras hoy.",
      "Aclarar lo que sentís traerá calma y cercanía.",
      "Momento favorable para compartir tiempo de calidad.",
      "Dejá atrás los malentendidos y apostá al diálogo."
    ],
    trabajo: [
      "Organizá tu agenda para evitar distracciones.",
      "Buen criterio para resolver un asunto pendiente.",
      "Una charla con colegas puede destrabar un proyecto.",
      "Cuidá los detalles antes de enviar o firmar algo.",
      "Tu iniciativa será bien recibida por el equipo."
    ],
    salud: [
      "Sumá una caminata corta y buena hidratación.",
      "Descansar bien esta noche será clave para recargar energía.",
      "Evitá sobrecargarte; hacé pausas activas.",
      "Cuidá tu postura y regalate unos minutos de calma.",
      "Elegí comidas livianas para mantener el ritmo del día."
    ],
    colores: ["Naranja", "Azul", "Verde", "Dorado", "Blanco", "Violeta", "Turquesa"]
  };

  function hashTexto(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }

  function cargarHoroscopo(signo) {
    if (vista !== "todo" && vista !== "horoscopo") return;
    var cont = root.getElementById("horoscopo-contenido");
    var hoyStr = new Date().toISOString().slice(0, 10);
    var seed = hashTexto(signo + "_" + hoyStr);

    var g = HOROSCOPO_DATA.general[seed % HOROSCOPO_DATA.general.length];
    var a = HOROSCOPO_DATA.amor[(seed >> 2) % HOROSCOPO_DATA.amor.length];
    var t = HOROSCOPO_DATA.trabajo[(seed >> 3) % HOROSCOPO_DATA.trabajo.length];
    var s = HOROSCOPO_DATA.salud[(seed >> 4) % HOROSCOPO_DATA.salud.length];
    var colorDia = HOROSCOPO_DATA.colores[(seed >> 5) % HOROSCOPO_DATA.colores.length];
    var num = (seed % 90) + 10;

    cont.innerHTML =
      '<div class="horo-card">' +
        '<p class="horo-texto">' + esc(g) + '</p>' +
        '<div class="horo-grid">' +
          '<div class="horo-dato"><span>❤️ Amor</span><p>' + esc(a) + '</p></div>' +
          '<div class="horo-dato"><span>💼 Trabajo</span><p>' + esc(t) + '</p></div>' +
          '<div class="horo-dato"><span>🌿 Bienestar</span><p>' + esc(s) + '</p></div>' +
        '</div>' +
        '<div class="horo-extra">' +
          '<span>🎲 Número del día: <strong>' + num + '</strong></span>' +
          '<span>🎨 Color: <strong>' + esc(colorDia) + '</strong></span>' +
        '</div>' +
      '</div>';
  }

  if (selectSigno) {
    selectSigno.addEventListener("change", function () {
      signoActual = selectSigno.value;
      cargarHoroscopo(signoActual);
    });
  }

  // ===== Conversor USD / EUR <-> ARS =====
  var tasasConv = { dolares: [], euro: null };

  function pintarConversor() {
    if (vista !== "todo" && vista !== "conversor") return;
    var cont = root.getElementById("conversor-contenido");
    var monto = parseFloat(root.getElementById("conv-monto").value);
    var modo = root.getElementById("conv-modo").value;
    if (isNaN(monto) || monto < 0) monto = 0;

    if (!tasasConv.dolares.length && !tasasConv.euro) return;

    var cards = [];
    if (modo === "usd-ars" || modo === "ars-usd") {
      var casas = ["oficial", "blue", "bolsa", "tarjeta"];
      tasasConv.dolares.filter(function (d) { return casas.indexOf(d.casa) !== -1; }).forEach(function (d) {
        var rate = Number(d.venta || d.compra || 0);
        if (!rate) return;
        var res = modo === "usd-ars"
          ? "$" + Math.round(monto * rate).toLocaleString("es-AR")
          : "US$ " + (monto / rate).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        cards.push('<div class="dolar-card"><div class="dolar-nombre">Dólar ' + esc(d.nombre || d.casa) +
          '</div><div class="dolar-col"><span>Resultado</span><strong>' + esc(res) + '</strong></div></div>');
      });
    } else if (tasasConv.euro) {
      var eurRate = Number(tasasConv.euro.venta || tasasConv.euro.compra || 0);
      if (eurRate) {
        var resEur = modo === "eur-ars"
          ? "$" + Math.round(monto * eurRate).toLocaleString("es-AR")
          : "€ " + (monto / eurRate).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        cards.push('<div class="dolar-card"><div class="dolar-nombre">Euro Oficial</div>' +
          '<div class="dolar-col"><span>Resultado</span><strong>' + esc(resEur) + '</strong></div></div>');
      }
    }
    cont.innerHTML = cards.length ? cards.join("") : '<div class="estado">Sin cotización disponible.</div>';
  }

  function cargarConversor() {
    if (vista !== "todo" && vista !== "conversor") return;
    Promise.all([
      fetch("https://dolarapi.com/v1/dolares").then(function (r) { return r.json(); }).catch(function () { return []; }),
      fetch("https://dolarapi.com/v1/cotizaciones/eur").then(function (r) { return r.json(); }).catch(function () { return null; })
    ]).then(function (res) {
      tasasConv.dolares = Array.isArray(res[0]) ? res[0] : [];
      tasasConv.euro = res[1];
      pintarConversor();
    });
  }

  var convMonto = root.getElementById("conv-monto");
  var convModo = root.getElementById("conv-modo");
  if (convMonto) convMonto.addEventListener("input", pintarConversor);
  if (convModo) convModo.addEventListener("change", pintarConversor);

  // ===== Criptomonedas en Vivo (CoinGecko) =====
  function cargarCripto() {
    if (vista !== "todo" && vista !== "cripto") return;
    var cont = root.getElementById("cripto-contenido");
    var meta = root.getElementById("cripto-fecha");

    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether&vs_currencies=usd,ars&include_24hr_change=true")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var items = [
          { id: "bitcoin", nombre: "Bitcoin (BTC)" },
          { id: "ethereum", nombre: "Ethereum (ETH)" },
          { id: "tether", nombre: "Tether (USDT)" }
        ];
        cont.innerHTML = items.map(function (it) {
          var d = data[it.id];
          if (!d) return "";
          var chg = Number(d.usd_24h_change || 0);
          var chgCls = chg >= 0 ? "var-pos" : "var-neg";
          var chgTxt = (chg >= 0 ? "+" : "") + chg.toFixed(2) + "% (24h)";
          var usd = "US$ " + Number(d.usd).toLocaleString("es-AR", { maximumFractionDigits: 2 });
          var ars = "$" + Math.round(Number(d.ars)).toLocaleString("es-AR");
          return '<div class="dolar-card">' +
            '<div class="dolar-nombre">' + esc(it.nombre) + '</div>' +
            '<div class="dolar-valores">' +
              '<div class="dolar-col"><span>USD</span><strong>' + esc(usd) + '</strong></div>' +
              '<div class="dolar-col"><span>ARS</span><strong>' + esc(ars) + '</strong></div>' +
            '</div>' +
            '<div class="' + chgCls + '" style="margin-top:6px;">' + esc(chgTxt) + '</div>' +
          '</div>';
        }).join("");
        meta.textContent = "Actualizado " + new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
      })
      .catch(function () {
        meta.textContent = "";
        cont.innerHTML = '<div class="estado">No se pudieron cargar las criptomonedas.</div>';
      });
  }

  // ===== Economía Argentina (Inflación y Riesgo País) =====
  function cargarEconomia() {
    if (vista !== "todo" && vista !== "economia") return;
    var cont = root.getElementById("economia-contenido");

    Promise.all([
      fetch("https://api.argentinadatos.com/v1/finanzas/indices/inflacion").then(function (r) { return r.json(); }).catch(function () { return []; }),
      fetch("https://api.argentinadatos.com/v1/finanzas/indices/riesgo-pais/ultimo").then(function (r) { return r.json(); }).catch(function () { return null; })
    ]).then(function (res) {
      var inf = Array.isArray(res[0]) ? res[0] : [];
      var ultimoInf = inf.length ? inf[inf.length - 1] : null;
      var ultimos12 = inf.slice(-12);
      var interanual = ultimos12.length === 12
        ? ((ultimos12.reduce(function (acc, x) { return acc * (1 + Number(x.valor) / 100); }, 1) - 1) * 100)
        : null;
      var rp = res[1];

      var html = "";
      if (ultimoInf) {
        html += '<div class="dolar-card"><div class="dolar-nombre">Inflación Mensual</div>' +
          '<div class="dolar-col"><span>' + esc(ultimoInf.fecha) + '</span><strong>' + esc(ultimoInf.valor) + '%</strong></div></div>';
      }
      if (interanual != null) {
        html += '<div class="dolar-card"><div class="dolar-nombre">Inflación Interanual</div>' +
          '<div class="dolar-col"><span>Últimos 12 meses</span><strong>' + esc(interanual.toFixed(1)) + '%</strong></div></div>';
      }
      if (rp && rp.valor != null) {
        html += '<div class="dolar-card"><div class="dolar-nombre">Riesgo País</div>' +
          '<div class="dolar-col"><span>' + esc(rp.fecha || "Último") + '</span><strong>' + esc(rp.valor) + ' pts</strong></div></div>';
      }
      cont.innerHTML = html || '<div class="estado">No se pudieron cargar los indicadores.</div>';
    });
  }

  // ===== Reloj Mundial por Ciudad =====
  var relojCiudadActual = getOpt("ciudad") || "Londres";
  var relojTzActual = "Europe/London";
  var relojTimer = null;
  var inputRelojCiudad = root.getElementById("input-reloj-ciudad");
  if (inputRelojCiudad) inputRelojCiudad.value = relojCiudadActual;

  function pintarReloj() {
    var cont = root.getElementById("reloj-resultado");
    var ahora = new Date();
    try {
      var hora = new Intl.DateTimeFormat("es-AR", {
        timeZone: relojTzActual, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(ahora);
      var fecha = new Intl.DateTimeFormat("es-AR", {
        timeZone: relojTzActual, weekday: "long", day: "numeric", month: "long", year: "numeric"
      }).format(ahora);
      cont.innerHTML =
        '<div class="reloj-box">' +
          '<div class="reloj-hora">' + esc(hora) + '</div>' +
          '<div class="reloj-fecha">' + esc(fecha) + '</div>' +
          '<div class="reloj-tz">📍 ' + esc(relojCiudadActual) + ' (' + esc(relojTzActual) + ')</div>' +
        '</div>';
    } catch (e) {
      cont.innerHTML = '<div class="estado">Zona horaria no compatible.</div>';
    }
  }

  function cargarRelojCiudad(nombre) {
    if (vista !== "todo" && vista !== "reloj") return;
    var q = String(nombre || "").trim();
    if (!q) return;
    if (relojTimer) clearInterval(relojTimer);
    root.getElementById("reloj-resultado").innerHTML = '<div class="estado">Buscando hora de ' + esc(q) + '...</div>';

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=es&format=json")
      .then(function (r) { return r.json(); })
      .then(function (geo) {
        var lugar = geo && geo.results && geo.results[0];
        if (!lugar || !lugar.timezone) throw new Error("NO_FOUND");
        relojCiudadActual = [lugar.name, lugar.country].filter(Boolean).join(", ");
        relojTzActual = lugar.timezone;
        pintarReloj();
        relojTimer = setInterval(pintarReloj, 1000);
      })
      .catch(function () {
        root.getElementById("reloj-resultado").innerHTML = '<div class="estado">No encontramos esa ciudad.</div>';
      });
  }

  var formReloj = root.getElementById("form-reloj");
  if (formReloj) {
    formReloj.addEventListener("submit", function (e) {
      e.preventDefault();
      cargarRelojCiudad(inputRelojCiudad.value);
    });
  }

  // ===== Efemérides Latinas =====
  function cargarEfemerides() {
    if (vista !== "todo" && vista !== "efemerides") return;
    var cont = root.getElementById("efem-contenido");
    var meta = root.getElementById("efem-fecha");
    var hoy = new Date();
    var mm = String(hoy.getMonth() + 1).padStart(2, "0");
    var dd = String(hoy.getDate()).padStart(2, "0");
    meta.textContent = hoy.toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    fetch("https://es.wikipedia.org/api/rest_v1/feed/onthisday/events/" + mm + "/" + dd)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var todos = (data && Array.isArray(data.events)) ? data.events : [];
        var regexLatam = /\b(Argentina|Buenos Aires|México|Colombia|Chile|Perú|Uruguay|Brasil|Venezuela|Ecuador|Bolivia|Paraguay|Cuba|Puerto Rico|República Dominicana|Guatemala|Costa Rica|Panamá|Honduras|El Salvador|Nicaragua|Latinoamérica|América Latina|Hispanoamérica|España|Madrid)\b/i;
        var latinos = todos.filter(function (ev) { return regexLatam.test(ev.text || ""); });
        var otros = todos.filter(function (ev) { return !regexLatam.test(ev.text || ""); });
        var elegidos = latinos.concat(otros).slice(0, 5);

        if (!elegidos.length) {
          cont.innerHTML = '<div class="estado">No hay efemérides disponibles hoy.</div>';
          return;
        }
        cont.innerHTML = '<ul class="efem-lista">' + elegidos.map(function (ev) {
          return '<li><strong>' + esc(ev.year) + '</strong>' + esc(ev.text) + '</li>';
        }).join("") + '</ul>';
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudieron cargar las efemérides.</div>';
      });
  }

  // ===== Próximos Feriados en Argentina (4 feriados) =====
  function cargarFeriados() {
    if (vista !== "todo" && vista !== "feriados") return;
    var cont = root.getElementById("feriados-contenido");
    var hoy = new Date();
    var hoyIso = hoy.toISOString().slice(0, 10);
    var anio = hoy.getFullYear();

    Promise.all([
      fetch("https://api.argentinadatos.com/v1/feriados/" + anio).then(function (r) { return r.json(); }).catch(function () { return []; }),
      fetch("https://api.argentinadatos.com/v1/feriados/" + (anio + 1)).then(function (r) { return r.json(); }).catch(function () { return []; })
    ]).then(function (res) {
      var todos = (Array.isArray(res[0]) ? res[0] : []).concat(Array.isArray(res[1]) ? res[1] : []);
      var proximos = todos.filter(function (f) { return f.fecha >= hoyIso; }).slice(0, 4);

      if (!proximos.length) {
        cont.innerHTML = '<div class="estado">No hay próximos feriados disponibles.</div>';
        return;
      }

      cont.innerHTML = proximos.map(function (f) {
        var fechaObj = new Date(f.fecha + "T00:00:00");
        var diffDias = Math.ceil((fechaObj - new Date(hoyIso + "T00:00:00")) / 86400000);
        var txtDias = diffDias === 0 ? "¡Es hoy!" : (diffDias === 1 ? "Mañana" : "Faltan " + diffDias + " días");
        var fechaLinda = !isNaN(fechaObj.getTime())
          ? fechaObj.toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
          : f.fecha;

        return '<div class="feriado-banner" style="margin-bottom:8px;">' +
          '<div><strong>' + esc(f.nombre) + '</strong><div class="widget-meta">' + esc(fechaLinda) + ' · ' + esc(f.tipo) + '</div></div>' +
          '<span class="feriado-dias">' + esc(txtDias) + '</span>' +
        '</div>';
      }).join("");
    }).catch(function () {
      cont.innerHTML = '<div class="estado">No se pudieron cargar los feriados.</div>';
    });
  }

  // ===== Frase del Día =====
  var FRASES_DIA = [
    { t: "La música expresa lo que no puede ser dicho y aquello sobre lo que es imposible permanecer en silencio.", a: "Victor Hugo" },
    { t: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.", a: "Robert Collier" },
    { t: "Haz de cada día tu obra maestra.", a: "John Wooden" },
    { t: "La mejor manera de predecir el futuro es creándolo.", a: "Peter Drucker" },
    { t: "No cuentes los días, haz que los días cuenten.", a: "Muhammad Ali" },
    { t: "La actitud es una pequeña cosa que hace una gran diferencia.", a: "Winston Churchill" },
    { t: "Donde hay voluntad, siempre hay un camino.", a: "Proverbio" },
    { t: "Cree que puedes y ya estarás a mitad de camino.", a: "Theodore Roosevelt" },
    { t: "Cada mañana nacemos de nuevo. Lo que hacemos hoy es lo que más importa.", a: "Buda" },
    { t: "La alegría más grande no está en no caer nunca, sino en levantarse cada vez.", a: "Confucio" },
    { t: "Lo que haces hoy puede mejorar todos tus mañanas.", a: "Ralph Marston" },
    { t: "Sé el cambio que quieres ver en el mundo.", a: "Mahatma Gandhi" }
  ];

  function cargarFrase() {
    if (vista !== "todo" && vista !== "frase") return;
    var cont = root.getElementById("frase-contenido");
    var meta = root.getElementById("frase-fecha");
    meta.textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });
    var f = FRASES_DIA[diaDelAnio() % FRASES_DIA.length];
    cont.innerHTML =
      '<blockquote class="salmo-cita">“' + esc(f.t) + '”</blockquote>' +
      '<div class="salmo-ref">— ' + esc(f.a) + '</div>';
  }

  // ===== Mini-Widget RadioNube (Sonando Ahora) =====
  var radioSlugActual = getOpt("slug") || "radiomax";
  var inputSlug = root.getElementById("input-slug");
  if (inputSlug) inputSlug.value = radioSlugActual;
  var radioAudio = null;

  function cargarRadio(slug) {
    if (vista !== "todo" && vista !== "radio") return;
    var s = String(slug || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (!s) return;
    radioSlugActual = s;
    var cont = root.getElementById("radio-resultado");
    cont.innerHTML = '<div class="estado">Cargando ' + esc(s) + '...</div>';

    if (radioAudio) { radioAudio.pause(); radioAudio = null; }

    fetch("https://json.servidordeapp.net/" + encodeURIComponent(s) + ".json")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (remoto) {
        var logo = remoto.logo_general_url || remoto.cover_url || "";
        var stream = remoto.audio_streaming_url ||
          (remoto.audio_server_number && remoto.audio_server_port
            ? "https://radio" + remoto.audio_server_number + ".servidorderadio.net:" + remoto.audio_server_port + "/stream"
            : "");
        var dialTxt = remoto.dial ? " · " + remoto.dial : "";

        cont.innerHTML =
          '<div class="radio-card">' +
            (logo ? '<img class="radio-logo" src="' + esc(logo) + '" alt="' + esc(remoto.name || s) + '">' : '') +
            '<div class="radio-info">' +
              '<div class="radio-nombre">' + esc(remoto.name || s) + esc(dialTxt) + '</div>' +
              '<div class="radio-tema" id="radio-now-playing">' + esc(remoto.slogan || "En vivo las 24 hs") + '</div>' +
            '</div>' +
            (stream ? '<button type="button" class="radio-btn-play" id="btn-radio-play">▶ Escuchar</button>' : '') +
          '</div>';

        if (stream) {
          radioAudio = new Audio(stream);
          var btnPlay = root.getElementById("btn-radio-play");
          btnPlay.addEventListener("click", function () {
            if (radioAudio.paused) {
              radioAudio.play();
              btnPlay.textContent = "⏸ Pausar";
            } else {
              radioAudio.pause();
              btnPlay.textContent = "▶ Escuchar";
            }
          });
        }

        if (remoto.radio_url_api) {
          fetch(remoto.radio_url_api)
            .then(function (r) { return r.json(); })
            .then(function (info) {
              var np = root.getElementById("radio-now-playing");
              if (np && info && info.title) np.textContent = "🎵 " + info.title;
            })
            .catch(function () {});
        }
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No encontramos la radio "' + esc(s) + '".</div>';
      });
  }

  var formRadio = root.getElementById("form-radio");
  if (formRadio) {
    formRadio.addEventListener("submit", function (e) {
      e.preventDefault();
      cargarRadio(inputSlug.value);
    });
  }

  // ===== Proverbio del Día (1 al 31 · Libro 20 en bolls.life) =====
  var PROVERBIOS_CLAVE = {
    1: { v: 7, t: "El principio de la sabiduría es el temor de Jehová; los insensatos desprecian la sabiduría y la enseñanza." },
    2: { v: 6, t: "Porque Jehová da la sabiduría, y de su boca viene el conocimiento y la inteligencia." },
    3: { v: 5, t: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia." },
    4: { v: 23, t: "Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida." },
    5: { v: 21, t: "Porque los caminos del hombre están ante los ojos de Jehová, y él considera todas sus veredas." },
    6: { v: 6, t: "Ve a la hormiga, oh perezoso, mira sus caminos, y sé sabio." },
    7: { v: 2, t: "Guarda mis mandamientos y vivirás, y mi ley como las niñas de tus ojos." },
    8: { v: 17, t: "Yo amo a los que me aman, y me hallan los que temprano me buscan." },
    9: { v: 10, t: "El temor de Jehová es el principio de la sabiduría, y el conocimiento del Santísimo es la inteligencia." },
    10: { v: 12, t: "El odio despierta rencillas; pero el amor cubrirá todas las faltas." },
    11: { v: 25, t: "El alma generosa será prosperada; y el que saciare, él también será saciado." },
    12: { v: 25, t: "La congoja en el corazón del hombre lo abate; mas la buena palabra lo alegra." },
    13: { v: 20, t: "El que anda con sabios, sabio será; mas el que se junta con necios será quebrantado." },
    14: { v: 26, t: "En el temor de Jehová está la fuerte confianza; y esperanza tendrán sus hijos." },
    15: { v: 1, t: "La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor." },
    16: { v: 3, t: "Encomienda a Jehová tus obras, y tus pensamientos serán afirmados." },
    17: { v: 17, t: "En todo tiempo ama el amigo, y es como un hermano en tiempo de angustia." },
    18: { v: 10, t: "Torre fuerte es el nombre de Jehová; a él correrá el justo, y será levantado." },
    19: { v: 21, t: "Muchos pensamientos hay en el corazón del hombre; mas el consejo de Jehová permanecerá." },
    20: { v: 7, t: "Camina en su integridad el justo; sus hijos son dichosos después de él." },
    21: { v: 21, t: "El que sigue la justicia y la misericordia hallará la vida, la justicia y la honra." },
    22: { v: 6, t: "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él." },
    23: { v: 17, t: "No tenga tu corazón envidia de los pecadores, antes persevera en el temor de Jehová todo el tiempo." },
    24: { v: 16, t: "Porque siete veces cae el justo, y vuelve a levantarse." },
    25: { v: 11, t: "Manzana de oro con figuras de plata es la palabra dicha como conviene." },
    26: { v: 20, t: "Sin leña se apaga el fuego, y donde no hay chismoso, cesa la contienda." },
    27: { v: 17, t: "Hierro con hierro se aguza; y así el hombre aguza el rostro de su amigo." },
    28: { v: 13, t: "El que encubre sus pecados no prosperará; mas el que los confiesa y se aparta alcanzará misericordia." },
    29: { v: 25, t: "El temor del hombre pondrá lazo; mas el que confía en Jehová será exaltado." },
    30: { v: 5, t: "Toda palabra de Dios es limpia; él es escudo a los que en él esperan." },
    31: { v: 30, t: "Engañosa es la gracia, y vana la hermosura; la mujer que teme a Jehová, ésa será alabada." }
  };

  function cargarProverbio() {
    if (vista !== "todo" && vista !== "proverbio") return;
    var cont = root.getElementById("proverbio-contenido");
    var hoy = new Date();
    var cap = hoy.getDate();
    var info = PROVERBIOS_CLAVE[cap] || PROVERBIOS_CLAVE[1];
    root.getElementById("proverbio-fecha").textContent = "Día " + cap + " del mes";

    function pintarProv(txt) {
      cont.innerHTML =
        '<blockquote class="salmo-cita">“' + esc(txt) + '”</blockquote>' +
        '<div class="salmo-ref">Proverbios ' + esc(cap + ":" + info.v) + ' · Reina-Valera 1960</div>';
    }

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4500) : null;
    fetch("https://bolls.life/get-text/RV1960/20/" + cap + "/", ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { if (!r.ok) throw new Error("HTTP"); return r.json(); })
      .then(function (versos) {
        if (timer) clearTimeout(timer);
        var hallado = (versos || []).find(function (x) { return x.verse === info.v; });
        pintarProv(hallado ? limpiarHtml(hallado.text) : info.t);
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        pintarProv(info.t);
      });
  }

  // ===== Caja de Promesas Bíblicas =====
  var PROMESAS_BIBLICAS = [
    { ref: "Isaías 41:10", libro: 23, cap: 41, v: 10, t: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia." },
    { ref: "Jeremías 29:11", libro: 24, cap: 29, v: 11, t: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis." },
    { ref: "Filipenses 4:13", libro: 50, cap: 4, v: 13, t: "Todo lo puedo en Cristo que me fortalece." },
    { ref: "Romanos 8:28", libro: 45, cap: 8, v: 28, t: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien." },
    { ref: "Mateo 11:28", libro: 40, cap: 11, v: 28, t: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar." },
    { ref: "Juan 14:27", libro: 43, cap: 14, v: 27, t: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo." },
    { ref: "Josué 1:9", libro: 6, cap: 1, v: 9, t: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas." },
    { ref: "Salmos 37:5", libro: 19, cap: 37, v: 5, t: "Encomienda a Jehová tu camino, y confía en él; y él hará." },
    { ref: "1 Pedro 5:7", libro: 60, cap: 5, v: 7, t: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros." },
    { ref: "2 Corintios 12:9", libro: 47, cap: 12, v: 9, t: "Bástate mi gracia; porque mi poder se perfecciona en la debilidad." }
  ];
  var promesaIdx = diaDelAnio() % PROMESAS_BIBLICAS.length;

  function mostrarPromesa(idx) {
    if (vista !== "todo" && vista !== "promesas") return;
    var p = PROMESAS_BIBLICAS[idx % PROMESAS_BIBLICAS.length];
    var cont = root.getElementById("promesas-contenido");
    cont.innerHTML =
      '<blockquote class="salmo-cita">“' + esc(p.t) + '”</blockquote>' +
      '<div class="salmo-ref">' + esc(p.ref) + ' · Reina-Valera 1960</div>';
  }

  var btnOtraPromesa = root.getElementById("btn-otra-promesa");
  if (btnOtraPromesa) {
    btnOtraPromesa.addEventListener("click", function () {
      promesaIdx = (promesaIdx + 1) % PROMESAS_BIBLICAS.length;
      mostrarPromesa(promesaIdx);
    });
  }

  // ===== Motivo de Oración del Día =====
  var ORACIONES_DIA = [
    { tema: "Por la familia y el hogar", texto: "Oremos hoy por la unidad, el perdón y la paz en cada hogar que nos escucha.", ref: "Josué 24:15" },
    { tema: "Por sanidad y fortaleza", texto: "Levantamos una oración por quienes atraviesan momentos de enfermedad o dolor, confiando en el consuelo de Dios.", ref: "Salmos 147:3" },
    { tema: "Por el trabajo y la provisión", texto: "Pedimos dirección y puertas abiertas para quienes buscan empleo o emprenden nuevos proyectos.", ref: "Filipenses 4:19" },
    { tema: "Por la paz en nuestras ciudades", texto: "Oremos por las autoridades, los barrios y la tranquilidad de toda nuestra comunidad.", ref: "1 Timoteo 2:1-2" },
    { tema: "Por los jóvenes y estudiantes", texto: "Oramos por sabiduría, propósito y protección para los jóvenes en sus estudios y decisiones.", ref: "1 Timoteo 4:12" },
    { tema: "Por gratitud y gozo", texto: "Damos gracias a Dios por un nuevo día, por la vida y por Su fidelidad en todo tiempo.", ref: "1 Tesalonicenses 5:18" },
    { tema: "Por la iglesia y las radios cristianas", texto: "Oremos para que el mensaje de fe y esperanza siga llegando a cada rincón a través de los medios.", ref: "Romanos 10:17" }
  ];

  function cargarOracion() {
    if (vista !== "todo" && vista !== "oracion") return;
    var cont = root.getElementById("oracion-contenido");
    root.getElementById("oracion-fecha").textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });
    var o = ORACIONES_DIA[diaDelAnio() % ORACIONES_DIA.length];
    cont.innerHTML =
      '<div class="horo-card">' +
        '<div class="dolar-nombre" style="margin-bottom:0;">🙏 ' + esc(o.tema) + '</div>' +
        '<p class="horo-texto">' + esc(o.texto) + '</p>' +
        '<div class="salmo-ref">' + esc(o.ref) + '</div>' +
      '</div>';
  }

  // ===== Cuenta Regresiva para el Próximo Culto =====
  var cultoTituloActual = getOpt("titulo") || "Culto Dominical";
  var cultoDiaActual = getOpt("dia") != null ? parseInt(getOpt("dia"), 10) : 0;
  if (isNaN(cultoDiaActual) || cultoDiaActual < 0 || cultoDiaActual > 6) cultoDiaActual = 0;
  var cultoHoraActual = /^\d{2}:\d{2}$/.test(getOpt("hora") || "") ? getOpt("hora") : "10:00";

  var inputCultoTitulo = root.getElementById("input-culto-titulo");
  var selectCultoDia = root.getElementById("select-culto-dia");
  var inputCultoHora = root.getElementById("input-culto-hora");
  if (inputCultoTitulo) inputCultoTitulo.value = cultoTituloActual;
  if (selectCultoDia) selectCultoDia.value = String(cultoDiaActual);
  if (inputCultoHora) inputCultoHora.value = cultoHoraActual;

  var DIAS_CULTO = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  var cultoTimer = null;

  function pintarCulto() {
    if (vista !== "todo" && vista !== "culto") return;
    var ahora = new Date();
    var partes = cultoHoraActual.split(":");
    var hh = parseInt(partes[0], 10);
    var mm = parseInt(partes[1], 10);

    var objetivo = new Date(ahora);
    objetivo.setHours(hh, mm, 0, 0);
    var diffDias = (cultoDiaActual - ahora.getDay() + 7) % 7;
    if (diffDias === 0 && objetivo <= ahora) diffDias = 7;
    objetivo.setDate(ahora.getDate() + diffDias);

    var ms = Math.max(0, objetivo - ahora);
    var d = Math.floor(ms / 86400000);
    var h = Math.floor((ms % 86400000) / 3600000);
    var m = Math.floor((ms % 3600000) / 60000);
    var s = Math.floor((ms % 60000) / 1000);
    var pad = function (n) { return String(n).padStart(2, "0"); };

    root.getElementById("culto-resultado").innerHTML =
      '<div class="reloj-box">' +
        '<div class="dolar-nombre" style="margin-bottom:4px;">⛪ ' + esc(cultoTituloActual) + '</div>' +
        '<div class="reloj-hora">' + (d > 0 ? d + 'd ' : '') + pad(h) + ':' + pad(m) + ':' + pad(s) + '</div>' +
        '<div class="reloj-tz">Todos los ' + esc(DIAS_CULTO[cultoDiaActual]) + ' · ' + esc(cultoHoraActual) + ' hs</div>' +
      '</div>';
  }

  var formCulto = root.getElementById("form-culto");
  if (formCulto) {
    formCulto.addEventListener("submit", function (e) {
      e.preventDefault();
      cultoTituloActual = inputCultoTitulo.value.trim() || "Culto Dominical";
      cultoDiaActual = parseInt(selectCultoDia.value, 10) || 0;
      cultoHoraActual = inputCultoHora.value || "10:00";
      pintarCulto();
    });
  }

  // ===== Lectura Bíblica del Día (Plan anual) =====
  var LIBROS_AT = [
    ["Génesis", 50], ["Éxodo", 40], ["Levítico", 27], ["Números", 36], ["Deuteronomio", 34],
    ["Josué", 24], ["Jueces", 21], ["Rut", 4], ["1 Samuel", 31], ["2 Samuel", 24],
    ["1 Reyes", 22], ["2 Reyes", 25], ["1 Crónicas", 29], ["2 Crónicas", 36], ["Esdras", 10],
    ["Nehemías", 13], ["Ester", 10], ["Job", 42], ["Proverbios", 31], ["Eclesiastés", 12],
    ["Cantares", 8], ["Isaías", 66], ["Jeremías", 52], ["Lamentaciones", 5], ["Ezequiel", 48],
    ["Daniel", 12], ["Oseas", 14], ["Joel", 3], ["Amós", 9], ["Abdías", 1],
    ["Jonás", 4], ["Miqueas", 7], ["Nahúm", 3], ["Habacuc", 3], ["Sofonías", 3],
    ["Hageo", 2], ["Zacarías", 14], ["Malaquías", 4]
  ];
  var LIBROS_NT = [
    ["Mateo", 28], ["Marcos", 16], ["Lucas", 24], ["Juan", 21], ["Hechos", 28],
    ["Romanos", 16], ["1 Corintios", 16], ["2 Corintios", 13], ["Gálatas", 6], ["Efesios", 6],
    ["Filipenses", 4], ["Colosenses", 4], ["1 Tesalonicenses", 5], ["2 Tesalonicenses", 3],
    ["1 Timoteo", 6], ["2 Timoteo", 4], ["Tito", 3], ["Filemón", 1], ["Hebreos", 13],
    ["Santiago", 5], ["1 Pedro", 5], ["2 Pedro", 3], ["1 Juan", 5], ["2 Juan", 1],
    ["3 Juan", 1], ["Judas", 1], ["Apocalipsis", 22]
  ];

  function expandirCapitulos(lista) {
    var out = [];
    lista.forEach(function (item) {
      for (var c = 1; c <= item[1]; c++) out.push(item[0] + " " + c);
    });
    return out;
  }

  function cargarLectura() {
    if (vista !== "todo" && vista !== "lectura") return;
    root.getElementById("lectura-fecha").textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });
    var dia = diaDelAnio();
    var at = expandirCapitulos(LIBROS_AT);
    var nt = expandirCapitulos(LIBROS_NT);
    var salmoCap = ((dia - 1) % 150) + 1;
    var capAt = at[(dia * 2) % at.length];
    var capNt = nt[dia % nt.length];

    root.getElementById("lectura-contenido").innerHTML =
      '<div class="grilla-dolar">' +
        '<div class="dolar-card"><div class="dolar-nombre">Antiguo Testamento</div><div class="dolar-col"><span>Hoy</span><strong>' + esc(capAt) + '</strong></div></div>' +
        '<div class="dolar-card"><div class="dolar-nombre">Salmos</div><div class="dolar-col"><span>Hoy</span><strong>Salmo ' + salmoCap + '</strong></div></div>' +
        '<div class="dolar-card"><div class="dolar-nombre">Nuevo Testamento</div><div class="dolar-col"><span>Hoy</span><strong>' + esc(capNt) + '</strong></div></div>' +
      '</div>';
  }

  if (root.getElementById("widget-dolar") || root.getElementById("widget-dolar-simple")) cargarDolar();
  if (root.getElementById("widget-conversor")) cargarConversor();
  if (root.getElementById("widget-cripto")) cargarCripto();
  if (root.getElementById("widget-economia")) cargarEconomia();
  if (root.getElementById("widget-clima")) cargarClimaCiudad(ciudadActual);
  if (root.getElementById("widget-clima-5d")) cargarClima5Dias(clima5dCiudadActual);
  if (root.getElementById("widget-reloj")) cargarRelojCiudad(relojCiudadActual);
  if (root.getElementById("widget-efemerides")) cargarEfemerides();
  if (root.getElementById("widget-feriados")) cargarFeriados();
  if (root.getElementById("widget-salmo")) cargarSalmo();
  if (root.getElementById("widget-proverbio")) cargarProverbio();
  if (root.getElementById("widget-promesas")) mostrarPromesa(promesaIdx);
  if (root.getElementById("widget-oracion")) cargarOracion();
  if (root.getElementById("widget-culto")) {
    pintarCulto();
    if (vista === "todo" || vista === "culto") cultoTimer = setInterval(pintarCulto, 1000);
  }
  if (root.getElementById("widget-lectura")) cargarLectura();
  if (root.getElementById("widget-frase")) cargarFrase();
  if (root.getElementById("widget-horoscopo")) cargarHoroscopo(signoActual);
  if (root.getElementById("widget-radio")) cargarRadio(radioSlugActual);
  // ===== Fórmula 1 (ESPN) =====
  function cargarF1() {
    if (vista !== "todo" && vista !== "f1") return;
    var cont = root.getElementById("f1-contenido");
    var meta = root.getElementById("f1-meta");
    if (!cont) return;

    fetch("https://site.api.espn.com/apis/site/v2/sports/racing/f1/scoreboard")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var ev = data && data.events && data.events[0];
        if (!ev) {
          cont.innerHTML = '<div class="estado">Sin Gran Premio activo en este momento.</div>';
          return;
        }
        var circuito = ev.circuit && ev.circuit.fullName ? ev.circuit.fullName : "";
        var estado = textoEstado(ev.status, ev.date);
        if (meta) meta.innerHTML = estado;

        var comps = ev.competitions || [];
        var carrera = comps[comps.length - 1] || {};
        var pilotos = (carrera.competitors || []).slice().sort(function (a, b) {
          return Number(a.order || 99) - Number(b.order || 99);
        }).slice(0, 6);

        var filas = pilotos.map(function (p, i) {
          var ath = p.athlete || {};
          return '<div class="equipo-fila">' +
            '<div class="equipo-info"><strong>' + (p.order || (i + 1)) + '°</strong><span class="equipo-nombre">' + esc(ath.displayName || "Piloto") + '</span></div>' +
            '<span class="widget-meta">' + esc(ath.flag && ath.flag.alt ? ath.flag.alt : "") + '</span>' +
          '</div>';
        }).join("");

        cont.innerHTML =
          '<div class="horo-card">' +
            '<div class="dolar-nombre" style="margin-bottom:4px;">🏁 ' + esc(ev.name || "Gran Premio") + '</div>' +
            (circuito ? '<div class="widget-meta" style="margin-bottom:10px;">📍 ' + esc(circuito) + '</div>' : '') +
            (filas || '<div class="estado">Clasificación aún no disponible.</div>') +
          '</div>';
      })
      .catch(function () {
        if (meta) meta.textContent = "";
        cont.innerHTML = '<div class="estado">No se pudo cargar Fórmula 1.</div>';
      });
  }

  // ===== Tenis ATP (ESPN) =====
  function cargarTenis() {
    if (vista !== "todo" && vista !== "tenis") return;
    var cont = root.getElementById("tenis-contenido");
    var meta = root.getElementById("tenis-meta");
    if (!cont) return;

    fetch("https://site.api.espn.com/apis/site/v2/sports/tennis/atp/scoreboard")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var ev = data && data.events && data.events[0];
        if (!ev) {
          cont.innerHTML = '<div class="estado">Sin torneos ATP disponibles ahora.</div>';
          return;
        }
        if (meta) meta.textContent = ev.name || "ATP Tour";
        var grupos = ev.groupings || [];
        var partidos = [];
        grupos.forEach(function (g) {
          (g.competitions || []).forEach(function (c) { partidos.push(c); });
        });
        partidos = partidos.slice(0, 6);

        if (!partidos.length) {
          cont.innerHTML = '<div class="estado">No hay partidos programados en este torneo.</div>';
          return;
        }

        cont.innerHTML = '<div class="grilla-partidos">' + partidos.map(function (c) {
          var cs = c.competitors || [];
          var est = textoEstado(c.status, c.date);
          var filas = cs.slice(0, 2).map(function (p) {
            var nombre = (p.athlete && p.athlete.displayName) || "Jugador";
            var cls = p.winner ? "equipo-nombre ganador" : "equipo-nombre";
            var sets = (p.linescores || []).map(function (s) { return s.value; }).join(" ");
            return '<div class="equipo-fila">' +
              '<div class="equipo-info"><span class="' + cls + '">' + esc(nombre) + '</span></div>' +
              '<span class="equipo-gol">' + esc(sets || "-") + '</span>' +
            '</div>';
          }).join("");
          return '<article class="partido"><div class="partido-estado">' + est + '</div>' + filas + '</article>';
        }).join("") + '</div>';
      })
      .catch(function () {
        if (meta) meta.textContent = "";
        cont.innerHTML = '<div class="estado">No se pudo cargar Tenis ATP.</div>';
      });
  }

  [].forEach.call(root.querySelectorAll(".widget-futbol-liga"), function (w) {
    inicializarTabsWidget(w);
    var wVista = w.getAttribute("data-vista");
    var wLiga = w.getAttribute("data-liga");
    if (wLiga && (vista === "todo" || vista === wVista)) {
      cargarPartidos(wLiga, w.querySelector(".futbol-partidos"), "soccer");
      cargarTabla(wLiga, w.querySelector(".futbol-tabla"), "soccer");
    }
  });

  var widgetNba = root.getElementById("widget-nba");
  if (widgetNba) {
    inicializarTabsWidget(widgetNba);
    if (vista === "todo" || vista === "nba") {
      cargarPartidos("nba", root.getElementById("nba-partidos"), "basketball");
      cargarTabla("nba", root.getElementById("nba-tabla"), "basketball");
    }
  }
  if (root.getElementById("widget-f1")) cargarF1();
  if (root.getElementById("widget-tenis")) cargarTenis();

  // ===== Widgets por País (Colombia, Chile, Uruguay) =====
  var PAISES_LATAM = [
    { id: "co", cc: "CO", locale: "es-CO", moneda: "COP", simbolo: "$ ", decimales: 0 },
    { id: "cl", cc: "CL", locale: "es-CL", moneda: "CLP", simbolo: "$ ", decimales: 0 },
    { id: "uy", cc: "UY", locale: "es-UY", moneda: "UYU", simbolo: "$U ", decimales: 2 },
    { id: "mx", cc: "MX", locale: "es-MX", moneda: "MXN", simbolo: "$ ", decimales: 2 }
  ];

  function formatearMonedaPais(val, cfg) {
    if (val == null || isNaN(Number(val))) return "-";
    return cfg.simbolo + Number(val).toLocaleString(cfg.locale, {
      minimumFractionDigits: cfg.decimales,
      maximumFractionDigits: cfg.decimales
    });
  }

  function cargarPaisDolar(cfg) {
    var clave = "dolar-" + cfg.id;
    var cont = root.getElementById(clave + "-contenido");
    if (!cont || (vista !== "todo" && vista !== clave)) return;
    var meta = root.getElementById(clave + "-fecha");

    fetch("https://" + cfg.id + ".dolarapi.com/v1/cotizaciones")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (lista) {
        if (!Array.isArray(lista) || !lista.length) throw new Error("Sin datos");
        cont.innerHTML = lista.slice(0, 6).map(function (d) {
          var compra = d.compra != null ? formatearMonedaPais(d.compra, cfg) : "-";
          var venta = d.venta != null ? formatearMonedaPais(d.venta, cfg) : (d.ultimoCierre != null ? formatearMonedaPais(d.ultimoCierre, cfg) : "-");
          return '<div class="dolar-card">' +
            '<div class="dolar-nombre">' + esc(d.nombre || d.moneda) + '</div>' +
            '<div class="dolar-valores">' +
              '<div class="dolar-col"><span>Compra</span><strong>' + esc(compra) + '</strong></div>' +
              '<div class="dolar-col"><span>Venta</span><strong>' + esc(venta) + '</strong></div>' +
            '</div>' +
          '</div>';
        }).join("");

        if (meta && lista[0] && lista[0].fechaActualizacion) {
          var f = new Date(lista[0].fechaActualizacion);
          if (!isNaN(f.getTime())) {
            meta.textContent = "Actualizado " + f.toLocaleTimeString(cfg.locale, { hour: "2-digit", minute: "2-digit" });
          }
        }
      })
      .catch(function () {
        if (meta) meta.textContent = "";
        cont.innerHTML = '<div class="estado">No se pudieron cargar las cotizaciones.</div>';
      });
  }

  function inicializarConversorPais(cfg) {
    var clave = "conversor-" + cfg.id;
    var cont = root.getElementById(clave + "-contenido");
    var inpMonto = root.getElementById("conv-" + cfg.id + "-monto");
    var selModo = root.getElementById("conv-" + cfg.id + "-modo");
    if (!cont || !inpMonto || !selModo || (vista !== "todo" && vista !== clave)) return;

    var tasas = [];

    function pintar() {
      var monto = parseFloat(inpMonto.value);
      if (isNaN(monto) || monto < 0) monto = 0;
      var modo = selModo.value;
      if (!tasas.length) return;

      var cards = [];
      if (modo === "usd-loc" || modo === "loc-usd") {
        tasas.filter(function (d) { return (d.moneda || "").indexOf("USD") === 0; }).slice(0, 3).forEach(function (d) {
          var rate = Number(d.venta || d.ultimoCierre || d.compra || 0);
          if (!rate) return;
          var res = modo === "usd-loc"
            ? formatearMonedaPais(monto * rate, cfg)
            : "US$ " + (monto / rate).toLocaleString(cfg.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          cards.push('<div class="dolar-card"><div class="dolar-nombre">' + esc(d.nombre || d.moneda) +
            '</div><div class="dolar-col"><span>Resultado</span><strong>' + esc(res) + '</strong></div></div>');
        });
      } else {
        var eur = tasas.find(function (d) { return d.moneda === "EUR"; });
        if (eur) {
          var eurRate = Number(eur.venta || eur.ultimoCierre || eur.compra || 0);
          if (eurRate) {
            var resEur = modo === "eur-loc"
              ? formatearMonedaPais(monto * eurRate, cfg)
              : "€ " + (monto / eurRate).toLocaleString(cfg.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            cards.push('<div class="dolar-card"><div class="dolar-nombre">' + esc(eur.nombre || "Euro") +
              '</div><div class="dolar-col"><span>Resultado</span><strong>' + esc(resEur) + '</strong></div></div>');
          }
        }
      }
      cont.innerHTML = cards.length ? cards.join("") : '<div class="estado">Sin cotización disponible.</div>';
    }

    inpMonto.addEventListener("input", pintar);
    selModo.addEventListener("change", pintar);

    fetch("https://" + cfg.id + ".dolarapi.com/v1/cotizaciones")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (lista) {
        tasas = Array.isArray(lista) ? lista : [];
        pintar();
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudo cargar el conversor.</div>';
      });
  }

  function cargarFeriadosNager(cfg) {
    var clave = "feriados-" + cfg.id;
    var cont = root.getElementById(clave + "-contenido");
    if (!cont || (vista !== "todo" && vista !== clave)) return;

    fetch("https://date.nager.at/api/v3/NextPublicHolidays/" + cfg.cc)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (lista) {
        var hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        var proximos = (Array.isArray(lista) ? lista : []).slice(0, 4);
        if (!proximos.length) {
          cont.innerHTML = '<div class="estado">No se encontraron próximos feriados.</div>';
          return;
        }
        cont.innerHTML = proximos.map(function (f) {
          var fechaObj = new Date(f.date + "T00:00:00");
          var dias = Math.ceil((fechaObj - hoy) / 86400000);
          var txtDias = dias <= 0 ? "¡Es hoy!" : (dias === 1 ? "Mañana" : "Faltan " + dias + " días");
          var fechaLinda = !isNaN(fechaObj.getTime())
            ? fechaObj.toLocaleDateString(cfg.locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" })
            : f.date;
          var tipoTxt = Array.isArray(f.types) && f.types.length ? f.types[0] : "Feriado";
          return '<div class="feriado-banner" style="margin-bottom:8px;">' +
            '<div><strong>' + esc(f.localName || f.name) + '</strong><div class="widget-meta">' + esc(fechaLinda) + ' · ' + esc(tipoTxt) + '</div></div>' +
            '<span class="feriado-dias">' + esc(txtDias) + '</span>' +
          '</div>';
        }).join("");
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudieron cargar los feriados.</div>';
      });
  }

  PAISES_LATAM.forEach(function (cfg) {
    cargarPaisDolar(cfg);
    inicializarConversorPais(cfg);
    cargarFeriadosNager(cfg);
  });

  // ===== Quiniela en Vivo (Lotería de la Ciudad · CORS abierto) =====
  var quinielaJurisActual = getOpt("juris") || "51";

  function inicializarQuiniela() {
    var cont = root.getElementById("quiniela-contenido");
    if (!cont || (vista !== "todo" && vista !== "quiniela")) return;
    var meta = root.getElementById("quiniela-meta");
    var sel = root.getElementById("select-quiniela-juris");

    var NOMBRES_JURIS = {
      "51": "Ciudad (Nacional)",
      "53": "Provincia Bs. As.",
      "72": "Santa Fe",
      "55": "Córdoba",
      "59": "Entre Ríos",
      "64": "Mendoza"
    };
    var MODALIDADES = {
      PREV: { nombre: "La Previa", hora: "10:15 hs", orden: 1 },
      PRIM: { nombre: "La Primera", hora: "12:00 hs", orden: 2 },
      MATU: { nombre: "Matutina", hora: "15:00 hs", orden: 3 },
      VESP: { nombre: "Vespertina", hora: "18:00 hs", orden: 4 },
      NOCT: { nombre: "Nocturna", hora: "21:00 hs", orden: 5 }
    };

    if (sel) {
      if ([].some.call(sel.options, function (o) { return o.value === quinielaJurisActual; })) {
        sel.value = quinielaJurisActual;
      } else {
        quinielaJurisActual = "51";
      }
    }

    var sorteosCargados = [];

    function fetchConTimeout(url, ms) {
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 8000) : null;
      return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
        .finally(function () { if (timer) clearTimeout(timer); });
    }

    function pintarPorJurisdiccion() {
      if (!sorteosCargados.length) return;
      var nombreJ = NOMBRES_JURIS[quinielaJurisActual] || "Quiniela";
      if (meta) meta.textContent = nombreJ + " · Últimos 5 turnos";

      // Mostrar en orden cronológico de turnos (Previa -> Nocturna) o del más reciente
      var lista = sorteosCargados.filter(function (s) {
        return s && s.jurisdicciones && s.jurisdicciones[quinielaJurisActual];
      }).sort(function (a, b) {
        var ma = MODALIDADES[a.modalidad] ? MODALIDADES[a.modalidad].orden : 99;
        var mb = MODALIDADES[b.modalidad] ? MODALIDADES[b.modalidad].orden : 99;
        return ma - mb;
      });

      if (!lista.length) {
        cont.innerHTML = '<div class="estado">Sin resultados disponibles para esta jurisdicción.</div>';
        return;
      }

      cont.innerHTML = lista.map(function (s) {
        var j = s.jurisdicciones[quinielaJurisActual];
        var nums = Array.isArray(j.numeros) ? j.numeros : [];
        var cabeza = nums[0] ? nums[0].val : "----";
        var mod = MODALIDADES[s.modalidad] || { nombre: s.modalidad || "Sorteo", hora: "" };
        var subtitulo = (s.fecha || "") + (mod.hora ? " · " + mod.hora : "");

        var grilla20 = nums.map(function (n) {
          return '<div style="display:flex;justify-content:space-between;font-size:.78rem;padding:2px 6px;border-radius:6px;background:var(--carta-2);">' +
            '<span style="color:var(--texto-suave);">' + esc(n.pos) + '°</span>' +
            '<strong>' + esc(n.val) + '</strong>' +
          '</div>';
        }).join("");

        return '<div class="dolar-card">' +
          '<div class="dolar-nombre">' + esc(mod.nombre) + ' <span class="widget-meta" style="font-weight:500;">(' + esc(subtitulo) + ')</span></div>' +
          '<div class="dolar-valores">' +
            '<div class="dolar-col"><span>Cabeza (1°)</span><strong style="font-size:1.35rem;color:var(--acento);">' + esc(cabeza) + '</strong></div>' +
            (j.letras ? '<div class="dolar-col"><span>Letras</span><strong>' + esc(j.letras) + '</strong></div>' : '') +
          '</div>' +
          '<details style="margin-top:8px;">' +
            '<summary style="cursor:pointer;font-size:.78rem;font-weight:700;color:var(--acento);">Ver los 20 premios</summary>' +
            '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-top:8px;">' + grilla20 + '</div>' +
          '</details>' +
        '</div>';
      }).join("");
    }

    if (sel) {
      sel.addEventListener("change", function () {
        quinielaJurisActual = sel.value || "51";
        pintarPorJurisdiccion();
      });
    }

    fetchConTimeout("https://quiniela.loteriadelaciudad.gob.ar/", 8000)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (html) {
        var ids = [];
        var mFirst = html.match(/resultados-data\.php\?sorteo=(\d+)/);
        if (mFirst) ids.push(mFirst[1]);

        var re = /data-value=['"](\d+)['"]/g;
        var match;
        while ((match = re.exec(html)) !== null && ids.length < 5) {
          if (ids.indexOf(match[1]) === -1) ids.push(match[1]);
        }

        if (!ids.length) throw new Error("Sin sorteos");

        return Promise.all(ids.map(function (id) {
          return fetchConTimeout("https://quiniela.loteriadelaciudad.gob.ar/includes/resultados-data.php?sorteo=" + encodeURIComponent(id), 8000)
            .then(function (r) { return r.ok ? r.text() : ""; })
            .then(function (jsTxt) {
              var m = jsTxt.match(/window\.RESULTADOS_DATA\s*=\s*(\[[\s\S]*\])\s*;?/);
              if (!m) return null;
              var arr = JSON.parse(m[1]);
              return Array.isArray(arr) && arr.length ? arr[arr.length - 1] : null;
            })
            .catch(function () { return null; });
        }));
      })
      .then(function (resultados) {
        sorteosCargados = resultados.filter(Boolean);
        if (!sorteosCargados.length) throw new Error("Sin datos");
        pintarPorJurisdiccion();
      })
      .catch(function () {
        if (meta) meta.textContent = "";
        cont.innerHTML = '<div class="estado">No se pudieron cargar los resultados de quiniela.</div>';
      });
  }

  inicializarQuiniela();

  // ===== Últimos Sismos en México (USGS GeoJSON · CORS abierto) =====
  function cargarSismosMx() {
    var cont = root.getElementById("sismos-mx-contenido");
    if (!cont || (vista !== "todo" && vista !== "sismos-mx")) return;

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;

    fetch("https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minlatitude=14&maxlatitude=33&minlongitude=-118&maxlongitude=-86&limit=5&minmagnitude=3.5",
      ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var feats = (data && data.features) || [];
        if (!feats.length) {
          cont.innerHTML = '<div class="estado">Sin sismos recientes ≥ 3.5 registrados.</div>';
          return;
        }
        cont.innerHTML = feats.map(function (f) {
          var p = f.properties || {};
          var g = f.geometry && Array.isArray(f.geometry.coordinates) ? f.geometry.coordinates : [];
          var mag = p.mag != null ? Number(p.mag).toFixed(1) : "-";
          var prof = g[2] != null ? Math.round(g[2]) + " km prof." : "";
          var fechaTxt = p.time
            ? new Date(p.time).toLocaleString("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
            : "";
          return '<div class="feriado-banner" style="margin-bottom:8px;">' +
            '<div><strong>' + esc(p.place || "México") + '</strong>' +
            '<div class="widget-meta">' + esc([fechaTxt, prof].filter(Boolean).join(" · ")) + '</div></div>' +
            '<span class="feriado-dias">M ' + esc(mag) + '</span>' +
          '</div>';
        }).join("");
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudo cargar el reporte sísmico.</div>';
      })
      .finally(function () { if (timer) clearTimeout(timer); });
  }

  cargarSismosMx();

  // ===== Feriados adicionales (PE, PY, EC, ES) =====
  [
    { id: "pe", cc: "PE", locale: "es-PE" },
    { id: "py", cc: "PY", locale: "es-PY" },
    { id: "ec", cc: "EC", locale: "es-EC" },
    { id: "es", cc: "ES", locale: "es-ES" }
  ].forEach(cargarFeriadosNager);

  // ===== Tipo de Cambio Internacional (open.er-api.com · CORS abierto) =====
  var erRatesCache = null;
  function obtenerTasasEr() {
    if (!erRatesCache) {
      erRatesCache = fetch("https://open.er-api.com/v6/latest/USD")
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
    }
    return erRatesCache;
  }

  function inicializarCambiosEr() {
    var configs = [
      { id: "pe", base: "PEN", items: [["USD", "Dólar (USD)"], ["EUR", "Euro (EUR)"], ["BRL", "Real (BRL)"], ["ARS", "Peso Arg (ARS)"]], dec: 2 },
      { id: "py", base: "PYG", items: [["USD", "Dólar (USD)"], ["EUR", "Euro (EUR)"], ["BRL", "Real (BRL)"], ["ARS", "Peso Arg (ARS)"]], dec: 0 },
      { id: "ec", base: "USD", items: [["EUR", "Euro (EUR)"], ["COP", "Peso Col (COP)"], ["PEN", "Sol Perú (PEN)"], ["MXN", "Peso Mex (MXN)"]], dec: 2 },
      { id: "es", base: "EUR", items: [["USD", "Dólar (USD)"], ["GBP", "Libra (GBP)"], ["ARS", "Peso Arg (ARS)"], ["MXN", "Peso Mex (MXN)"]], dec: 2 }
    ];

    var activos = configs.filter(function (c) {
      var k = "cambio-" + c.id;
      return root.getElementById(k + "-contenido") && (vista === "todo" || vista === k);
    });
    if (!activos.length) return;

    obtenerTasasEr().then(function (data) {
      var r = (data && data.rates) || {};
      activos.forEach(function (c) {
        var cont = root.getElementById("cambio-" + c.id + "-contenido");
        var meta = root.getElementById("cambio-" + c.id + "-fecha");
        var rateBase = r[c.base] || 1;
        if (meta) meta.textContent = "Base " + c.base;
        cont.innerHTML = c.items.map(function (it) {
          var code = it[0];
          var label = it[1];
          var val = c.base === "USD" ? r[code] : (rateBase / (r[code] || 1));
          var txt = val ? Number(val).toLocaleString("es-AR", { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec }) + " " + c.base : "-";
          if (c.base === "USD" && val) txt = Number(val).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + code;
          return '<div class="dolar-card"><div class="dolar-nombre">' + esc(label) + '</div><div class="dolar-col"><span>Referencia</span><strong>' + esc(txt) + '</strong></div></div>';
        }).join("");
      });
    }).catch(function () {
      activos.forEach(function (c) {
        var cont = root.getElementById("cambio-" + c.id + "-contenido");
        if (cont) cont.innerHTML = '<div class="estado">No se pudo cargar el tipo de cambio.</div>';
      });
    });
  }
  inicializarCambiosEr();

  // ===== Conversor Global (generales.html) =====
  function inicializarConversorGlobal() {
    var cont = root.getElementById("conversor-global-contenido");
    var inpMonto = root.getElementById("conv-global-monto");
    var selOrigen = root.getElementById("conv-global-origen");
    if (!cont || !inpMonto || !selOrigen || (vista !== "todo" && vista !== "conversor-global")) return;

    var rates = null;
    var DESTS = ["USD", "EUR", "ARS", "COP", "CLP", "UYU", "MXN", "PEN", "PYG", "BRL"];

    function pintar() {
      if (!rates) return;
      var monto = parseFloat(inpMonto.value);
      if (isNaN(monto) || monto < 0) monto = 0;
      var orig = selOrigen.value;
      var rOrig = rates[orig] || 1;
      cont.innerHTML = DESTS.filter(function (d) { return d !== orig && rates[d]; }).slice(0, 6).map(function (d) {
        var res = (monto / rOrig) * rates[d];
        var dec = (d === "PYG" || d === "COP" || d === "CLP") ? 0 : 2;
        var txt = res.toLocaleString("es-AR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + " " + d;
        return '<div class="dolar-card"><div class="dolar-nombre">' + esc(d) + '</div><div class="dolar-col"><span>Equivale</span><strong>' + esc(txt) + '</strong></div></div>';
      }).join("");
    }

    inpMonto.addEventListener("input", pintar);
    selOrigen.addEventListener("change", pintar);

    obtenerTasasEr().then(function (data) {
      rates = (data && data.rates) || null;
      if (!rates) throw new Error("Sin tasas");
      pintar();
    }).catch(function () {
      cont.innerHTML = '<div class="estado">No se pudo cargar el conversor global.</div>';
    });
  }
  inicializarConversorGlobal();

  // ===== Calidad del Aire e Índice UV (Open-Meteo) =====
  var aireCiudadActual = getOpt("ciudad") || "Buenos Aires";
  function inicializarAireUv() {
    var cont = root.getElementById("aire-uv-resultado");
    var form = root.getElementById("form-aire-uv");
    var inp = root.getElementById("input-aire-ciudad");
    var meta = root.getElementById("aire-uv-meta");
    if (!cont || (vista !== "todo" && vista !== "aire-uv")) return;
    if (inp) inp.value = aireCiudadActual;

    function cargar(q) {
      cont.innerHTML = '<div class="estado">Consultando aire y UV de ' + esc(q) + '...</div>';
      fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=es&format=json")
        .then(function (r) { return r.json(); })
        .then(function (geo) {
          var l = geo && geo.results && geo.results[0];
          if (!l) throw new Error("NO_FOUND");
          aireCiudadActual = l.name || q;
          if (meta) meta.textContent = [l.name, l.country].filter(Boolean).join(", ");
          return fetch("https://air-quality-api.open-meteo.com/v1/air-quality?latitude=" + encodeURIComponent(l.latitude) +
            "&longitude=" + encodeURIComponent(l.longitude) + "&current=uv_index,pm2_5,european_aqi");
        })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var c = d && d.current;
          if (!c) throw new Error("Sin datos");
          var aqi = c.european_aqi != null ? c.european_aqi : "-";
          var aqiTxt = aqi <= 20 ? "Excelente" : (aqi <= 40 ? "Buena" : (aqi <= 60 ? "Moderada" : "Alta"));
          var uv = c.uv_index != null ? Number(c.uv_index).toFixed(1) : "-";
          var uvTxt = uv < 3 ? "Bajo" : (uv < 6 ? "Moderado" : (uv < 8 ? "Alto" : "Muy alto"));
          var pm = c.pm2_5 != null ? Number(c.pm2_5).toFixed(1) + " µg/m³" : "-";
          cont.innerHTML =
            '<div class="dolar-card"><div class="dolar-nombre">Calidad del Aire (AQI)</div><div class="dolar-col"><span>' + esc(aqiTxt) + '</span><strong>' + esc(aqi) + '</strong></div></div>' +
            '<div class="dolar-card"><div class="dolar-nombre">Índice UV</div><div class="dolar-col"><span>' + esc(uvTxt) + '</span><strong>' + esc(uv) + '</strong></div></div>' +
            '<div class="dolar-card"><div class="dolar-nombre">Partículas PM2.5</div><div class="dolar-col"><span>Actual</span><strong>' + esc(pm) + '</strong></div></div>';
        })
        .catch(function () {
          cont.innerHTML = '<div class="estado">No se pudo cargar la calidad del aire.</div>';
        });
    }

    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); if (inp) cargar(inp.value); });
    cargar(aireCiudadActual);
  }
  inicializarAireUv();

  // ===== Salida del Sol y Fase Lunar =====
  var solCiudadActual = getOpt("ciudad") || "Buenos Aires";
  function inicializarSolLuna() {
    var cont = root.getElementById("sol-luna-resultado");
    var form = root.getElementById("form-sol-luna");
    var inp = root.getElementById("input-sol-ciudad");
    var meta = root.getElementById("sol-luna-meta");
    if (!cont || (vista !== "todo" && vista !== "sol-luna")) return;
    if (inp) inp.value = solCiudadActual;

    function faseLunar() {
      var ref = new Date("2026-01-18T19:52:00Z").getTime();
      var ciclo = 29.53058867 * 86400000;
      var f = ((Date.now() - ref) % ciclo + ciclo) % ciclo / ciclo;
      if (f < 0.06 || f >= 0.94) return "🌑 Luna Nueva";
      if (f < 0.22) return "🌒 Creciente";
      if (f < 0.28) return "🌓 Cuarto Creciente";
      if (f < 0.44) return "🌔 Gibosa Creciente";
      if (f < 0.56) return "🌕 Luna Llena";
      if (f < 0.72) return "🌖 Gibosa Menguante";
      if (f < 0.78) return "🌗 Cuarto Menguante";
      return "🌘 Menguante";
    }

    function cargar(q) {
      cont.innerHTML = '<div class="estado">Calculando sol y luna de ' + esc(q) + '...</div>';
      fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=es&format=json")
        .then(function (r) { return r.json(); })
        .then(function (geo) {
          var l = geo && geo.results && geo.results[0];
          if (!l) throw new Error("NO_FOUND");
          solCiudadActual = l.name || q;
          if (meta) meta.textContent = [l.name, l.country].filter(Boolean).join(", ");
          return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + encodeURIComponent(l.latitude) +
            "&longitude=" + encodeURIComponent(l.longitude) + "&daily=sunrise,sunset&forecast_days=1&timezone=auto");
        })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var sr = d && d.daily && d.daily.sunrise && d.daily.sunrise[0];
          var ss = d && d.daily && d.daily.sunset && d.daily.sunset[0];
          var hSr = sr ? sr.slice(11, 16) + " hs" : "-";
          var hSs = ss ? ss.slice(11, 16) + " hs" : "-";
          cont.innerHTML =
            '<div class="dolar-card"><div class="dolar-nombre">🌅 Amanecer</div><div class="dolar-col"><span>Hoy</span><strong>' + esc(hSr) + '</strong></div></div>' +
            '<div class="dolar-card"><div class="dolar-nombre">🌇 Atardecer</div><div class="dolar-col"><span>Hoy</span><strong>' + esc(hSs) + '</strong></div></div>' +
            '<div class="dolar-card"><div class="dolar-nombre">🌙 Fase Lunar</div><div class="dolar-col"><span>Actual</span><strong>' + esc(faseLunar()) + '</strong></div></div>';
        })
        .catch(function () {
          cont.innerHTML = '<div class="estado">No se pudieron cargar los datos solares.</div>';
        });
    }

    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); if (inp) cargar(inp.value); });
    cargar(solCiudadActual);
  }
  inicializarSolLuna();

  // ===== Significado de los Sueños (Quiniela 00-99) =====
  function inicializarSuenos() {
    var cont = root.getElementById("suenos-contenido");
    var inp = root.getElementById("input-suenos");
    if (!cont || (vista !== "todo" && vista !== "suenos")) return;

    var SUENOS = [
      ["00","Huevos"],["01","Agua"],["02","Niño"],["03","San Cono"],["04","La Cama"],["05","Gato"],["06","Perro"],["07","Revólver"],["08","Incendio"],["09","Arroyo"],
      ["10","La Leche"],["11","Palito"],["12","Soldado"],["13","La Yeta"],["14","Borracho"],["15","Niña Bonita"],["16","Anillo"],["17","Desgracia"],["18","Sangre"],["19","Pescado"],
      ["20","La Fiesta"],["21","La Mujer"],["22","El Loco"],["23","Cocinero"],["24","Caballo"],["25","Gallina"],["26","La Misa"],["27","El Peine"],["28","El Cerro"],["29","San Pedro"],
      ["30","Santa Rosa"],["31","La Luz"],["32","Dinero"],["33","Cristo"],["34","Cabeza"],["35","Pajarito"],["36","Manteca"],["37","Dentista"],["38","Piedras"],["39","Lluvia"],
      ["40","Cura"],["41","Cucho"],["42","Zapatilla"],["43","Balcón"],["44","La Cárcel"],["45","El Vino"],["46","Tomates"],["47","Muerto"],["48","Muerto que habla"],["49","La Carne"],
      ["50","El Pan"],["51","Serrucho"],["52","Madre"],["53","El Barco"],["54","La Vaca"],["55","Los Gallegos"],["56","La Caída"],["57","Jorobado"],["58","Ahogado"],["59","Planta"],
      ["60","Virgen"],["61","Escopeta"],["62","Inundación"],["63","Casamiento"],["64","Llanto"],["65","Cazador"],["66","Lombrices"],["67","Víbora"],["68","Sobrinos"],["69","Vicios"],
      ["70","Muerto sueño"],["71","Excremento"],["72","Sorpresa"],["73","Hospital"],["74","Negros"],["75","Payaso"],["76","Llamas"],["77","Las Piernas"],["78","Ramera"],["79","Ladrón"],
      ["80","La Bocha"],["81","Flores"],["82","Pelea"],["83","Mal Tiempo"],["84","Iglesia"],["85","Linterna"],["86","Humo"],["87","Piojos"],["88","El Papa"],["89","La Rata"],
      ["90","El Miedo"],["91","Excusado"],["92","Médico"],["93","Enamorado"],["94","Cementerio"],["95","Anteojos"],["96","Marido"],["97","La Mesa"],["98","Lavandera"],["99","Hermanos"]
    ];

    function pintar(filtro) {
      var q = String(filtro || "").trim().toLowerCase();
      var lista = q
        ? SUENOS.filter(function (s) { return s[0].indexOf(q) !== -1 || s[1].toLowerCase().indexOf(q) !== -1; })
        : SUENOS.slice(0, 12);
      cont.innerHTML = lista.length
        ? lista.slice(0, 12).map(function (s) {
            return '<div class="dolar-card"><div class="dolar-nombre">N° ' + esc(s[0]) + '</div><div class="dolar-col"><span>Significado</span><strong>' + esc(s[1]) + '</strong></div></div>';
          }).join("")
        : '<div class="estado">No encontramos coincidencias para "' + esc(q) + '".</div>';
    }

    if (inp) inp.addEventListener("input", function () { pintar(inp.value); });
    pintar("");
  }
  inicializarSuenos();

  // ===== Botón Pedí tu Tema por WhatsApp =====
  var waTelActual = getOpt("tel") || "5491100000000";
  var waMsgActual = getOpt("msg") || "¡Hola! Quiero pedir un tema musical en la radio.";
  var waBtnActual = getOpt("btn") || "💬 Enviar mensaje por WhatsApp";

  function inicializarWhatsapp() {
    var cont = root.getElementById("whatsapp-resultado");
    var form = root.getElementById("form-whatsapp");
    var inpTel = root.getElementById("input-wa-tel");
    var inpMsg = root.getElementById("input-wa-msg");
    var inpBtn = root.getElementById("input-wa-btn");
    if (!cont || (vista !== "todo" && vista !== "whatsapp")) return;

    if (inpTel) inpTel.value = waTelActual;
    if (inpMsg) inpMsg.value = waMsgActual;
    if (inpBtn) inpBtn.value = waBtnActual;

    function pintar() {
      var tel = String(waTelActual).replace(/\D/g, "");
      var href = "https://wa.me/" + encodeURIComponent(tel) + "?text=" + encodeURIComponent(waMsgActual);
      cont.innerHTML = '<div style="text-align:center;padding:8px 0;">' +
        '<a href="' + esc(href) + '" target="_blank" rel="noopener" class="home-cta" style="background:#16A34A;">' + esc(waBtnActual) + '</a>' +
      '</div>';
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (inpTel && inpTel.value.trim()) waTelActual = inpTel.value.trim();
        if (inpMsg && inpMsg.value.trim()) waMsgActual = inpMsg.value.trim();
        if (inpBtn && inpBtn.value.trim()) waBtnActual = inpBtn.value.trim();
        pintar();
      });
    }
    pintar();
  }
  inicializarWhatsapp();

  // ===== NFL y UFC (deportes.html) =====
  var widgetNfl = root.getElementById("widget-nfl");
  if (widgetNfl) {
    inicializarTabsWidget(widgetNfl);
    if (vista === "todo" || vista === "nfl") {
      cargarPartidos("nfl", root.getElementById("nfl-partidos"), "football");
      cargarTabla("nfl", root.getElementById("nfl-tabla"), "football");
    }
  }

  function cargarUfc() {
    var cont = root.getElementById("ufc-contenido");
    var meta = root.getElementById("ufc-meta");
    if (!cont || (vista !== "todo" && vista !== "ufc")) return;

    fetch("https://site.api.espn.com/apis/site/v2/sports/mma/ufc/scoreboard")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var ev = data && data.events && data.events[0];
        if (!ev) { cont.innerHTML = '<div class="estado">Sin cartelera UFC disponible ahora.</div>'; return; }
        if (meta) meta.innerHTML = textoEstado(ev.status, ev.date);
        var comps = (ev.competitions || []).slice(0, 6);
        cont.innerHTML = '<div class="dolar-nombre" style="margin-bottom:10px;">🥊 ' + esc(ev.name || "UFC") + '</div>' +
          '<div class="grilla-partidos">' + comps.map(function (c) {
            var cs = c.competitors || [];
            var filas = cs.slice(0, 2).map(function (p) {
              var n = (p.athlete && p.athlete.displayName) || "Peleador";
              var cls = p.winner ? "equipo-nombre ganador" : "equipo-nombre";
              return '<div class="equipo-fila"><div class="equipo-info"><span class="' + cls + '">' + esc(n) + '</span></div>' +
                '<span class="widget-meta">' + (p.winner ? "🏆" : "") + '</span></div>';
            }).join("");
            return '<article class="partido"><div class="partido-estado">' + textoEstado(c.status, c.date) + '</div>' + filas + '</article>';
          }).join("") + '</div>';
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudo cargar UFC.</div>';
      });
  }
  cargarUfc();

  // ===== Widgets Cristianos Nuevos: Tu Momento, Devocional, Lector Biblia =====
  var animoActual = getOpt("animo") || "ansioso";
  function inicializarAnimo() {
    var cont = root.getElementById("animo-contenido");
    var sel = root.getElementById("select-animo");
    if (!cont || (vista !== "todo" && vista !== "animo")) return;

    var ANIMOS = {
      ansioso: { t: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.", ref: "Filipenses 4:6" },
      triste: { t: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.", ref: "Salmos 34:18" },
      "sin-fuerzas": { t: "El da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.", ref: "Isaías 40:29" },
      agradecido: { t: "Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.", ref: "1 Tesalonicenses 5:18" },
      paz: { t: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.", ref: "Juan 14:27" },
      dudas: { t: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.", ref: "Santiago 1:5" }
    };

    if (sel) {
      if (ANIMOS[animoActual]) sel.value = animoActual;
      sel.addEventListener("change", function () { animoActual = sel.value; pintar(); });
    }
    function pintar() {
      var a = ANIMOS[animoActual] || ANIMOS.ansioso;
      cont.innerHTML = '<blockquote class="salmo-cita">“' + esc(a.t) + '”</blockquote>' +
        '<div class="salmo-ref">' + esc(a.ref) + ' · Reina-Valera 1960</div>';
    }
    pintar();
  }
  inicializarAnimo();

  function cargarDevocional() {
    var cont = root.getElementById("devocional-contenido");
    var meta = root.getElementById("devocional-fecha");
    if (!cont || (vista !== "todo" && vista !== "devocional")) return;
    if (meta) meta.textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    var DEVOS = [
      { titulo: "Confiar en medio de la tormenta", ref: "Marcos 4:39", vers: "Y levantándose, reprendió al viento, y dijo al mar: Calla, enmudece.", reflex: "Aunque el viento parezca fuerte, la voz de Jesús sigue teniendo la última palabra sobre tu día. Descansá en Su cuidado." },
      { titulo: "Un paso a la vez", ref: "Salmos 119:105", vers: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino.", reflex: "Dios no siempre muestra todo el mapa, pero sí ilumina el próximo paso. Hoy caminá con fe en Su dirección." },
      { titulo: "Fuerzas renovadas cada mañana", ref: "Lamentaciones 3:22-23", vers: "Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana.", reflex: "Cada amanecer es una oportunidad nueva que Dios te regala. Dejá atrás el peso de ayer." },
      { titulo: "Propósito en cada detalle", ref: "Romanos 8:28", vers: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien.", reflex: "Nada en tu vida es casualidad. Incluso las esperas están siendo usadas para formar tu carácter y bendecirte." },
      { titulo: "Paz que guarda el corazón", ref: "Filipenses 4:7", vers: "Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos.", reflex: "Cuando entregás tus cargas en oración, Dios mismo se encarga de custodiar tu mente y tu tranquilidad." }
    ];
    var d = DEVOS[diaDelAnio() % DEVOS.length];
    cont.innerHTML = '<div class="horo-card">' +
      '<div class="dolar-nombre" style="margin-bottom:6px;">🌅 ' + esc(d.titulo) + '</div>' +
      '<blockquote class="salmo-cita" style="margin-bottom:8px;">“' + esc(d.vers) + '”</blockquote>' +
      '<p class="horo-texto">' + esc(d.reflex) + '</p>' +
      '<div class="salmo-ref">' + esc(d.ref) + ' · Reina-Valera 1960</div>' +
    '</div>';
  }
  cargarDevocional();

  var bibliaLibroActual = getOpt("libro") || "19";
  var bibliaCapActual = getOpt("cap") || "23";
  function inicializarBiblia() {
    var cont = root.getElementById("biblia-contenido");
    var sel = root.getElementById("select-biblia-libro");
    var inp = root.getElementById("input-biblia-cap");
    var btn = root.getElementById("btn-biblia-leer");
    if (!cont || !sel || !inp || (vista !== "todo" && vista !== "biblia")) return;

    var LIBROS = [
      [1,"Génesis",50],[19,"Salmos",150],[20,"Proverbios",31],[23,"Isaías",66],
      [40,"Mateo",28],[41,"Marcos",16],[42,"Lucas",24],[43,"Juan",21],
      [44,"Hechos",28],[45,"Romanos",16],[49,"Efesios",6],[50,"Filipenses",4],
      [59,"Santiago",5],[66,"Apocalipsis",22]
    ];

    sel.innerHTML = LIBROS.map(function (b) {
      return '<option value="' + b[0] + '">' + esc(b[1]) + '</option>';
    }).join("");
    sel.value = String(bibliaLibroActual);
    inp.value = String(bibliaCapActual);

    function cargar() {
      bibliaLibroActual = sel.value || "19";
      bibliaCapActual = String(Math.max(1, parseInt(inp.value, 10) || 1));
      cont.innerHTML = '<div class="estado">Cargando texto bíblico...</div>';
      fetch("https://bolls.life/get-text/RV1960/" + encodeURIComponent(bibliaLibroActual) + "/" + encodeURIComponent(bibliaCapActual) + "/")
        .then(function (r) { if (!r.ok) throw new Error("HTTP"); return r.json(); })
        .then(function (versos) {
          if (!Array.isArray(versos) || !versos.length) throw new Error("Sin versos");
          cont.innerHTML = versos.map(function (v) {
            return '<p style="font-size:.88rem;margin-bottom:6px;line-height:1.55;"><strong>' + esc(v.verse) + '.</strong> ' + esc(limpiarHtml(v.text)) + '</p>';
          }).join("");
        })
        .catch(function () {
          cont.innerHTML = '<div class="estado">No se encontró ese capítulo en Reina-Valera 1960.</div>';
        });
    }

    if (btn) btn.addEventListener("click", cargar);
    sel.addEventListener("change", function () { inp.value = "1"; cargar(); });
    cargar();
  }
  inicializarBiblia();

  // ===== Cuenta Regresiva a Evento =====
  var anioSig = new Date().getFullYear() + 1;
  var eventoTituloActual = getOpt("titulo") || ("Año Nuevo " + anioSig);
  var eventoFechaActual = getOpt("fecha") || (anioSig + "-01-01T00:00");

  function inicializarEvento() {
    var cont = root.getElementById("evento-resultado");
    var form = root.getElementById("form-evento");
    var inpTit = root.getElementById("input-evento-titulo");
    var inpFec = root.getElementById("input-evento-fecha");
    if (!cont || (vista !== "todo" && vista !== "cuenta-regresiva")) return;

    if (inpTit) inpTit.value = eventoTituloActual;
    if (inpFec) inpFec.value = eventoFechaActual;

    function pintar() {
      var target = new Date(eventoFechaActual);
      if (isNaN(target.getTime())) {
        cont.innerHTML = '<div class="estado">Fecha inválida.</div>';
        return;
      }
      var ms = Math.max(0, target.getTime() - Date.now());
      var d = Math.floor(ms / 86400000);
      var h = Math.floor((ms % 86400000) / 3600000);
      var m = Math.floor((ms % 3600000) / 60000);
      var s = Math.floor((ms % 60000) / 1000);
      var pad = function (n) { return String(n).padStart(2, "0"); };
      cont.innerHTML = '<div class="reloj-box">' +
        '<div class="dolar-nombre" style="margin-bottom:4px;">⏱️ ' + esc(eventoTituloActual) + '</div>' +
        '<div class="reloj-hora">' + (ms === 0 ? "¡Llegó el momento!" : (d + "d " + pad(h) + ":" + pad(m) + ":" + pad(s))) + '</div>' +
        '<div class="reloj-tz">' + esc(target.toLocaleString("es-AR", { dateStyle: "medium", timeStyle: "short" })) + '</div>' +
      '</div>';
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (inpTit && inpTit.value.trim()) eventoTituloActual = inpTit.value.trim();
        if (inpFec && inpFec.value) eventoFechaActual = inpFec.value;
        pintar();
      });
    }
    pintar();
    setInterval(pintar, 1000);
  }
  inicializarEvento();

  // ===== Generador de Código QR =====
  var qrTextoActual = getOpt("texto") || "https://widgets.radionube.online";
  function inicializarQr() {
    var cont = root.getElementById("qr-resultado");
    var inp = root.getElementById("input-qr-texto");
    if (!cont || (vista !== "todo" && vista !== "qr")) return;
    if (inp) inp.value = qrTextoActual;

    function pintar() {
      var val = String(qrTextoActual || "").trim() || "https://widgets.radionube.online";
      var src = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=" + encodeURIComponent(val);
      cont.innerHTML = '<img src="' + esc(src) + '" alt="Código QR" width="160" height="160" style="border-radius:12px;border:1px solid var(--linea);background:#fff;padding:4px;">' +
        '<div class="widget-meta" style="margin-top:8px;word-break:break-all;">' + esc(val) + '</div>';
    }
    if (inp) {
      inp.addEventListener("input", function () { qrTextoActual = inp.value; pintar(); });
    }
    pintar();
  }
  inicializarQr();

  // ===== Tasas de Plazo Fijo e Índice UVA (BCRA · ArgentinaDatos) =====
  function cargarPlazoFijo() {
    var cont = root.getElementById("plazo-fijo-contenido");
    var meta = root.getElementById("plazo-fijo-meta");
    if (!cont || (vista !== "todo" && vista !== "plazo-fijo")) return;

    Promise.all([
      fetch("https://api.argentinadatos.com/v1/finanzas/tasas/plazoFijo").then(function (r) { return r.json(); }).catch(function () { return []; }),
      fetch("https://api.argentinadatos.com/v1/finanzas/indices/uva").then(function (r) { return r.json(); }).catch(function () { return []; })
    ]).then(function (res) {
      var bancos = (Array.isArray(res[0]) ? res[0] : []).filter(function (b) { return b.tnaClientes > 0; })
        .sort(function (a, b) { return b.tnaClientes - a.tnaClientes; }).slice(0, 5);
      var uvas = Array.isArray(res[1]) ? res[1] : [];
      var ultUva = uvas.length ? uvas[uvas.length - 1] : null;

      if (meta && ultUva) meta.textContent = "UVA al " + ultUva.fecha;
      var cards = [];
      if (ultUva) {
        cards.push('<div class="dolar-card"><div class="dolar-nombre">Valor UVA Hoy</div><div class="dolar-col"><span>BCRA</span><strong>$' +
          esc(Number(ultUva.valor).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + '</strong></div></div>');
      }
      bancos.forEach(function (b) {
        var tna = (Number(b.tnaClientes) * 100).toFixed(2) + "%";
        cards.push('<div class="dolar-card"><div class="dolar-nombre">' + esc(b.entidad) + '</div><div class="dolar-col"><span>TNA 30d</span><strong>' + esc(tna) + '</strong></div></div>');
      });
      cont.innerHTML = cards.length ? cards.join("") : '<div class="estado">Sin datos disponibles del BCRA.</div>';
    });
  }
  cargarPlazoFijo();

  // ===== Teléfonos Útiles de Emergencia (AR) =====
  function cargarEmergencias() {
    var cont = root.getElementById("emergencias-contenido");
    if (!cont || (vista !== "todo" && vista !== "emergencias")) return;
    var NUMS = [
      ["911", "Policía / Emergencias"],
      ["107", "Ambulancia / SAME"],
      ["100", "Bomberos"],
      ["103", "Defensa Civil"],
      ["144", "Violencia de Género"],
      ["141", "Asistencia Sedronar"]
    ];
    cont.innerHTML = NUMS.map(function (n) {
      return '<div class="dolar-card"><div class="dolar-nombre">' + esc(n[1]) + '</div><div class="dolar-col"><span>Línea gratuita</span><strong style="font-size:1.3rem;color:var(--acento);">' + esc(n[0]) + '</strong></div></div>';
    }).join("");
  }
  cargarEmergencias();

  // ===== Agenda Resumen: Partidos de Hoy (ESPN) =====
  function cargarAgendaFutbol() {
    var cont = root.getElementById("agenda-futbol-contenido");
    var meta = root.getElementById("agenda-futbol-meta");
    if (!cont || (vista !== "todo" && vista !== "agenda-futbol")) return;

    var ligas = [
      ["arg.1", "🇦🇷 Argentina"],
      ["conmebol.libertadores", "🏆 Libertadores"],
      ["uefa.champions", "⭐ Champions"],
      ["esp.1", "🇪🇸 La Liga"],
      ["eng.1", "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier"]
    ];
    if (meta) meta.textContent = new Date().toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" });

    Promise.all(ligas.map(function (lg) {
      return fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/" + lg[0] + "/scoreboard")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          return ((d && d.events) || []).slice(0, 3).map(function (ev) { return { liga: lg[1], ev: ev }; });
        })
        .catch(function () { return []; });
    })).then(function (grupos) {
      var todos = [].concat.apply([], grupos).slice(0, 9);
      if (!todos.length) {
        cont.innerHTML = '<div class="estado">No hay partidos destacados programados para hoy.</div>';
        return;
      }
      cont.innerHTML = '<div class="grilla-partidos">' + todos.map(function (item) {
        var ev = item.ev;
        var comp = (ev.competitions && ev.competitions[0]) || {};
        var eqs = comp.competitors || [];
        var loc = eqs.find(function (c) { return c.homeAway === "home"; }) || eqs[0] || {};
        var vis = eqs.find(function (c) { return c.homeAway === "away"; }) || eqs[1] || {};
        var ini = ev.status && ev.status.type && ev.status.type.state !== "pre";
        function row(e) {
          var t = e.team || {};
          return '<div class="equipo-fila"><div class="equipo-info"><span class="equipo-nombre">' +
            esc(t.shortDisplayName || t.displayName || "Equipo") + '</span></div>' +
            '<span class="equipo-gol">' + (ini ? esc(e.score != null ? e.score : "0") : "-") + '</span></div>';
        }
        return '<article class="partido"><div class="partido-estado"><span>' + esc(item.liga) + '</span>' + textoEstado(ev.status, ev.date) + '</div>' + row(loc) + row(vis) + '</article>';
      }).join("") + '</div>';
    });
  }
  cargarAgendaFutbol();

  // ===== Trivia Bíblica del Día =====
  function inicializarTrivia() {
    var cont = root.getElementById("trivia-contenido");
    var meta = root.getElementById("trivia-fecha");
    if (!cont || (vista !== "todo" && vista !== "trivia-biblica")) return;
    if (meta) meta.textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    var TRIVIAS = [
      { p: "¿Cuántos días y noches llovió sobre la tierra durante el diluvio?", opts: ["30 días", "40 días", "70 días"], ok: 1, ref: "Génesis 7:12" },
      { p: "¿Qué instrumento tocaba David para aliviar el espíritu de Saúl?", opts: ["Trompeta", "Flauta", "Arpa"], ok: 2, ref: "1 Samuel 16:23" },
      { p: "¿En qué ciudad nació Jesús?", opts: ["Nazaret", "Belén", "Jerusalén"], ok: 1, ref: "Mateo 2:1" },
      { p: "¿Quién fue arrojado al foso de los leones por orar a Dios?", opts: ["Daniel", "José", "Jonás"], ok: 0, ref: "Daniel 6:16" },
      { p: "¿Cuál es el libro más corto del Antiguo Testamento?", opts: ["Malaquías", "Abdías", "Joel"], ok: 1, ref: "Abdías (1 capítulo)" }
    ];
    var q = TRIVIAS[diaDelAnio() % TRIVIAS.length];
    cont.innerHTML = '<div class="horo-card"><div class="dolar-nombre" style="margin-bottom:10px;">' + esc(q.p) + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
      q.opts.map(function (o, i) { return '<button type="button" class="tab-btn btn-trivia-opt" data-idx="' + i + '">' + esc(o) + '</button>'; }).join("") +
      '</div><div id="trivia-res" class="widget-meta">Elegí una respuesta</div></div>';

    [].forEach.call(cont.querySelectorAll(".btn-trivia-opt"), function (b) {
      b.addEventListener("click", function () {
        var idx = parseInt(b.getAttribute("data-idx"), 10);
        var res = cont.querySelector("#trivia-res");
        if (idx === q.ok) {
          res.innerHTML = '<strong style="color:var(--verde);">✅ ¡Correcto!</strong> · ' + esc(q.ref);
        } else {
          res.innerHTML = '<strong style="color:var(--rojo);">❌ Casi:</strong> la respuesta es <strong>' + esc(q.opts[q.ok]) + '</strong> · ' + esc(q.ref);
        }
      });
    });
  }
  inicializarTrivia();

  // ===== Himno Clásico del Día =====
  function cargarHimno() {
    var cont = root.getElementById("himno-contenido");
    var meta = root.getElementById("himno-fecha");
    if (!cont || (vista !== "todo" && vista !== "himno")) return;
    if (meta) meta.textContent = new Date().toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    var HIMNOS = [
      { tit: "Sublime Gracia", autor: "John Newton (1779)", letra: "Sublime gracia del Señor, que a un infeliz salvó; yo ciego fui, mas hoy veo ya, perdido y Él me halló." },
      { tit: "Castillo Fuerte es Nuestro Dios", autor: "Martín Lutero (1529)", letra: "Castillo fuerte es nuestro Dios, defensa y buen escudo; con Su poder nos librará en este trance agudo." },
      { tit: "Santo, Santo, Santo", autor: "Reginald Heber (1826)", letra: "Santo, Santo, Santo, Señor Omnipotente; siempre el labio mío loores Te dará. Santo, Santo, Santo, Te adoro reverente, Dios en tres personas, bendita Trinidad." },
      { tit: "En Jesucristo, Mártir de Paz", autor: "Anónimo / Himnario Clásico", letra: "En Jesucristo, mártir de paz, en horas negras de tempestad, hallan las almas dulce solaz, grato consuelo, felicidad." },
      { tit: "Cerca de Ti, Señor", autor: "Sarah F. Adams (1841)", letra: "Cerca de Ti, Señor, quiero morar; Tu grande y tierno amor quiero gozar. Llena mi pobre ser, limpia mi corazón; hazme Tu rostro ver en comunión." }
    ];
    var h = HIMNOS[diaDelAnio() % HIMNOS.length];
    cont.innerHTML = '<div class="horo-card"><div class="dolar-nombre" style="margin-bottom:6px;">🎶 ' + esc(h.tit) + '</div>' +
      '<blockquote class="salmo-cita" style="margin-bottom:8px;">“' + esc(h.letra) + '”</blockquote>' +
      '<div class="salmo-ref">' + esc(h.autor) + '</div></div>';
  }
  cargarHimno();

  // ===== Cumpleaños de Famosos Hoy y Celebraciones (Wikipedia REST · CORS abierto) =====
  function cargarWikiOnThisDay(tipo, contId, metaId, modo) {
    var cont = root.getElementById(contId);
    var meta = root.getElementById(metaId);
    if (!cont || (vista !== "todo" && vista !== modo)) return;

    var hoy = new Date();
    var mm = String(hoy.getMonth() + 1).padStart(2, "0");
    var dd = String(hoy.getDate()).padStart(2, "0");
    var anioActual = hoy.getFullYear();
    if (meta) meta.textContent = hoy.toLocaleDateString("es-AR", { day: "numeric", month: "long" });

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;

    fetch("https://es.wikipedia.org/api/rest_v1/feed/onthisday/" + tipo + "/" + mm + "/" + dd,
      ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var lista = (data && data[tipo]) || [];
        if (tipo === "births") {
          lista = lista.filter(function (x) { return x.year && x.year >= 1940 && x.year <= anioActual - 10; });
          lista.sort(function (a, b) { return b.year - a.year; });
        }
        if (tipo === "holidays") {
          var vistos = {};
          var limpios = [];
          lista.forEach(function (it) {
            var raw = String(it.text || "").replace(/\u00a0/g, " ").trim();
            if (!raw) return;
            var pais = "Mundo";
            var resto = raw;
            var mPais = raw.match(/^([^\n:]{2,60}):\s*\n([\s\S]+)$/);
            if (mPais) {
              var pRaw = mPais[1].trim();
              // Limpiar repeticion de Wikipedia ("Estados Unidos Estados Unidos" -> "Estados Unidos", "FilipinasFilipinas Filipinas" -> "Filipinas")
              var mitad = pRaw.match(/^(.+?)\1\s+\1$/);
              if (mitad) {
                pais = mitad[1].trim();
              } else {
                var w = pRaw.split(/\s+/);
                var half = Math.floor(w.length / 2);
                if (w.length >= 2 && w.length % 2 === 0 && w.slice(0, half).join(" ") === w.slice(half).join(" ")) {
                  pais = w.slice(0, half).join(" ");
                } else {
                  pais = w.length > 1 && w[0].indexOf(w[w.length - 1]) !== -1 ? w[w.length - 1] : pRaw;
                }
              }
              resto = mPais[2].trim();
            }
            var primeraLinea = resto.split("\n")[0].trim();
            var puntoIdx = primeraLinea.indexOf(".");
            var titulo = puntoIdx > 8 ? primeraLinea.slice(0, puntoIdx + 1) : primeraLinea;
            if (titulo.length > 110) titulo = titulo.slice(0, 107) + "...";
            var clave = pais + "|" + titulo;
            if (!vistos[clave]) {
              vistos[clave] = true;
              limpios.push({ pais: pais, titulo: titulo });
            }
          });
          var top = limpios.slice(0, 6);
          if (!top.length) {
            cont.innerHTML = '<div class="estado">Sin celebraciones registradas para hoy.</div>';
            return;
          }
          cont.innerHTML = '<div class="grilla-dolar">' + top.map(function (c) {
            return '<div class="dolar-card">' +
              '<div class="dolar-nombre">🎉 ' + esc(c.pais) + '</div>' +
              '<div style="font-size:.88rem;font-weight:600;line-height:1.45;color:var(--texto);">' + esc(c.titulo) + '</div>' +
            '</div>';
          }).join("") + '</div>';
          return;
        }
        var items = lista.slice(0, 6);
        if (!items.length) {
          cont.innerHTML = '<div class="estado">Sin registros disponibles para hoy.</div>';
          return;
        }
        cont.innerHTML = '<div class="grilla-dolar">' + items.map(function (it) {
          var titulo = tipo === "births" && it.year
            ? ("🎂 " + (anioActual - it.year) + " años · " + it.year)
            : "🎂 Hoy";
          return '<div class="dolar-card">' +
            '<div class="dolar-nombre">' + esc(titulo) + '</div>' +
            '<div style="font-size:.88rem;font-weight:600;line-height:1.45;color:var(--texto);">' + esc(it.text || "") + '</div>' +
          '</div>';
        }).join("") + '</div>';
      })
      .catch(function () {
        cont.innerHTML = '<div class="estado">No se pudo cargar la información de Wikipedia.</div>';
      })
      .finally(function () { if (timer) clearTimeout(timer); });
  }

  cargarWikiOnThisDay("births", "cumpleanos-hoy-contenido", "cumpleanos-hoy-fecha", "cumpleanos-hoy");
  cargarWikiOnThisDay("holidays", "celebraciones-hoy-contenido", "celebraciones-hoy-fecha", "celebraciones-hoy");

  // ===== Calculadora de Edad y Próximo Cumpleaños =====
  function inicializarCalculadoraEdad() {
    var cont = root.getElementById("calculadora-edad-contenido");
    var inp = root.getElementById("input-edad-fecha");
    if (!cont || !inp || (vista !== "todo" && vista !== "calculadora-edad")) return;

    function signoZodiaco(d, m) {
      var cortes = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
      var signos = ["♑ Capricornio", "♒ Acuario", "♓ Piscis", "♈ Aries", "♉ Tauro", "♊ Géminis", "♋ Cáncer", "♌ Leo", "♍ Virgo", "♎ Libra", "♏ Escorpio", "♐ Sagitario"];
      return d < cortes[m - 1] ? signos[m - 1] : signos[m % 12];
    }

    function pintar() {
      var val = inp.value;
      if (!val) return;
      var nac = new Date(val + "T00:00:00");
      var hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      if (isNaN(nac.getTime()) || nac > hoy) {
        cont.innerHTML = '<div class="estado">Ingresá una fecha de nacimiento válida.</div>';
        return;
      }

      var anios = hoy.getFullYear() - nac.getFullYear();
      var meses = hoy.getMonth() - nac.getMonth();
      var dias = hoy.getDate() - nac.getDate();
      if (dias < 0) {
        meses -= 1;
        dias += new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
      }
      if (meses < 0) {
        anios -= 1;
        meses += 12;
      }

      var prox = new Date(hoy.getFullYear(), nac.getMonth(), nac.getDate());
      if (prox < hoy) prox.setFullYear(hoy.getFullYear() + 1);
      var faltan = Math.round((prox - hoy) / 86400000);
      var proxTxt = faltan === 0 ? "🎂 ¡Hoy es tu cumple!" : (faltan === 1 ? "Mañana" : "Faltan " + faltan + " días");
      var signo = signoZodiaco(nac.getDate(), nac.getMonth() + 1);

      cont.innerHTML =
        '<div class="dolar-card"><div class="dolar-nombre">Edad Exacta</div><div class="dolar-col"><span>' + meses + 'm ' + dias + 'd</span><strong>' + anios + ' años</strong></div></div>' +
        '<div class="dolar-card"><div class="dolar-nombre">Próximo Cumpleaños</div><div class="dolar-col"><span>Cuenta regresiva</span><strong>' + esc(proxTxt) + '</strong></div></div>' +
        '<div class="dolar-card"><div class="dolar-nombre">Signo Zodiacal</div><div class="dolar-col"><span>Horóscopo</span><strong>' + esc(signo) + '</strong></div></div>';
    }

    inp.addEventListener("input", pintar);
    inp.addEventListener("change", pintar);
    pintar();
  }
  inicializarCalculadoraEdad();

  // ===== Fecha y Reloj en Vivo en la Home =====
  var homeRelojEl = root.getElementById("home-reloj-vivo");
  if (homeRelojEl) {
    var MESES_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    function actualizarHomeReloj() {
      var ahora = new Date();
      var fechaTxt = ahora.getDate() + " de " + MESES_ES[ahora.getMonth()] + " " + ahora.getFullYear();
      var pad = function (n) { return String(n).padStart(2, "0"); };
      var horaTxt = pad(ahora.getHours()) + ":" + pad(ahora.getMinutes()) + ":" + pad(ahora.getSeconds());
      homeRelojEl.textContent = "Generados hoy " + fechaTxt + " · son las " + horaTxt;
    }
    actualizarHomeReloj();
    setInterval(actualizarHomeReloj, 1000);
  }
  }

  window.RadioNubeWidgets = { init: init };
  if (!window.__RN_EMBED_LOADING__) {
    init(document, null);
  }
})();
