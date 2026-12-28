/* VISITAS: avisa a GoatCounter de que alguien ha abierto la pagina. Sin cookies.
   No manda la direccion completa: los enlaces compartidos (?e=...) y los de cambiar la contrasena no salen de aqui.
   Panel: https://coleccionpez.goatcounter.com */
(function () {
  "use strict";
  var l = location, r = document.referrer;
  if (l.hostname !== "coleccionpez.github.io" || window !== window.top || navigator.webdriver) return;
  var compartida = /[?&]e=/.test(l.search);
  function cuenta() {
    var p = { p: compartida ? "/estanteria-compartida" : "/", t: compartida ? "Estantería compartida" : "Portada", s: [screen.width, screen.height, devicePixelRatio || 1].join(","), rnd: Math.random().toString(36).slice(2, 8) };
    if (r && r.indexOf(l.origin) !== 0) p.r = r.split(/[?#]/)[0];
    new Image().src = "https://coleccionpez.goatcounter.com/count?" + Object.keys(p).map(function (k) { return k + "=" + encodeURIComponent(p[k]); }).join("&");
  }
  if (document.visibilityState === "hidden") document.addEventListener("visibilitychange", cuenta, { once: true }); else cuenta();
})();
