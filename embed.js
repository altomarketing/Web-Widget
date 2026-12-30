(function () {
  "use strict";

  var scriptActual = document.currentScript || (function () {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      if (scripts[i].src && scripts[i].src.indexOf("embed.js") !== -1) return scripts[i];
    }
    return null;
  })();

  var baseUrl = scriptActual && scriptActual.src
    ? scriptActual.src.replace(/\/[^/?#]*(\?.*)?$/, "/")
    : "https://widgets.radionube.online/";

  var VISTA_PAGINA = {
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

  var LIGA_VISTA = {
    "arg.1": "futbol-arg",
    "conmebol.libertadores": "futbol-libertadores",
    "conmebol.sudamericana": "futbol-sudamericana",
    "esp.1": "futbol-laliga",
    "eng.1": "futbol-premier",
    "uefa.champions": "futbol-champions"
  };

  var cachePaginas = window.__RN_PAGE_CACHE__ || (window.__RN_PAGE_CACHE__ = {});

  function asegurarFuente() {
    if (document.querySelector('link[data-rn-font="1"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
    link.setAttribute("data-rn-font", "1");
    document.head.appendChild(link);
  }

  function cargarEngine() {
    if (window.RadioNubeWidgets && window.RadioNubeWidgets.init) {
      return Promise.resolve(window.RadioNubeWidgets);
    }
    if (window.__RN_ENGINE_PROMISE__) return window.__RN_ENGINE_PROMISE__;

    window.__RN_EMBED_LOADING__ = true;
    window.__RN_ENGINE_PROMISE__ = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = baseUrl + "js/widgets.js";
      s.async = true;
      s.onload = function () {
        if (window.RadioNubeWidgets && window.RadioNubeWidgets.init) {
          resolve(window.RadioNubeWidgets);
        } else {
          reject(new Error("Motor no disponible"));
        }
      };
      s.onerror = function () { reject(new Error("Error cargando widgets.js")); };
      document.head.appendChild(s);
    });
    return window.__RN_ENGINE_PROMISE__;
  }

  function obtenerHtmlPagina(pagina) {
    if (!cachePaginas[pagina]) {
      cachePaginas[pagina] = fetch(baseUrl + pagina)
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text();
        })
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    return cachePaginas[pagina];
  }

  function montarWidget(el) {
    if (!el || el.getAttribute("data-rn-init") === "1") return;
    var vista = el.getAttribute("data-vista") || "";
    if (vista === "futbol") {
      vista = LIGA_VISTA[el.getAttribute("data-liga") || "arg.1"] || "futbol-arg";
    }
    var pagina = VISTA_PAGINA[vista];
    if (!pagina) return;

    el.setAttribute("data-rn-init", "1");

    var opts = {
      vista: vista,
      embed: true,
      ciudad: el.getAttribute("data-ciudad"),
      liga: el.getAttribute("data-liga"),
      juris: el.getAttribute("data-juris"),
      tel: el.getAttribute("data-tel"),
      msg: el.getAttribute("data-msg"),
      btn: el.getAttribute("data-btn"),
      animo: el.getAttribute("data-animo"),
      libro: el.getAttribute("data-libro"),
      cap: el.getAttribute("data-cap"),
      fecha: el.getAttribute("data-fecha"),
      texto: el.getAttribute("data-texto"),
      pais: el.getAttribute("data-pais"),
      signo: el.getAttribute("data-signo"),
      slug: el.getAttribute("data-slug"),
      titulo: el.getAttribute("data-titulo"),
      dia: el.getAttribute("data-dia"),
      hora: el.getAttribute("data-hora"),
      tema: el.getAttribute("data-tema"),
      color: el.getAttribute("data-color")
    };

    var shadow = el.shadowRoot || el.attachShadow({ mode: "open" });
    shadow.innerHTML =
      '<link rel="stylesheet" href="' + baseUrl + 'css/style.css">' +
      '<div class="rn-scope modo-embed">' +
        '<div class="estado" style="padding:18px;text-align:center;">Cargando widget...</div>' +
      '</div>';

    Promise.all([obtenerHtmlPagina(pagina), cargarEngine()])
      .then(function (res) {
        var doc = res[0];
        var engine = res[1];
        var sec = doc.getElementById("widget-" + vista);
        if (!sec) throw new Error("Widget no encontrado");

        var scope = shadow.querySelector(".rn-scope");
        scope.innerHTML = "";
        scope.appendChild(document.importNode(sec, true));
        engine.init(shadow, opts);
      })
      .catch(function () {
        var scope = shadow.querySelector(".rn-scope");
        if (scope) {
          scope.innerHTML = '<div style="padding:16px;font-family:sans-serif;color:#64748B;">No se pudo cargar el widget.</div>';
        }
      });
  }

  function vincularUtmHost(el) {
    try {
      var wrap = el.closest ? el.closest(".rn-widget-wrap") : el.parentNode;
      if (!wrap) return;
      var link = wrap.querySelector('a[href*="radionube.online"]');
      if (!link || link.getAttribute("data-rn-utm") === "1") return;
      link.setAttribute("data-rn-utm", "1");
      link.addEventListener("mousedown", function () {
        try {
          var host = (window.location && window.location.hostname) || "";
          if (!host) return;
          var u = new URL(link.href);
          u.searchParams.set("utm_content", host);
          link.href = u.toString();
        } catch (e) {}
      });
    } catch (e) {}
  }

  function inicializarTodos() {
    asegurarFuente();
    var nodos = document.querySelectorAll(".rn-widget[data-vista]");
    for (var i = 0; i < nodos.length; i++) {
      montarWidget(nodos[i]);
      vincularUtmHost(nodos[i]);
    }
  }

  window.RadioNubeEmbedInit = inicializarTodos;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarTodos);
  } else {
    inicializarTodos();
  }
})();
