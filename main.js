(function () {
  "use strict";
  var I = window.PEZ_IDIOMAS, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
  var slug = function (t) { return norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var cero = function (n, k) { return ("0000" + n).slice(-k); };
  function seguro(f) { try { f(); } catch (e) { console.warn(e); } }

  /* ---------- datos ---------- */
  var porId = {}, nuevos = [], de2025 = [], IGUAL = {};
  /* foto cambiada (PEZ_FOTOS en catalogo.js): direccion nueva, para que nadie siga viendo la antigua guardada en su navegador */
  var fotoDe = function (id) { var v = (window.PEZ_FOTOS || {})[id]; return "img/pez/" + cero(id, 4) + ".jpg" + (v ? "?" + v : ""); };
  var S = window.PEZ_CATALOGO.map(function (s) {
    var o = { n: s[0], c: s[1], k: slug(s[0]), foto: fotoDe(s[3]), en: s[4] };
    o.d = s[2].map(function (d) { return porId[d[0]] = { id: String(d[0]), n: d[1], y: d[2], en: d[3], s: o, f: fotoDe(d[0]) }; });
    return o;
  });
  /* un mismo PEZ en mas de una serie (PEZ_TAMBIEN en catalogo.js): es la misma ficha, con una sola marca, y en los totales cuenta una vez */
  Object.keys(window.PEZ_TAMBIEN || {}).forEach(function (id) {
    window.PEZ_TAMBIEN[id].forEach(function (x) {
      var p = porId[id], s = S.filter(function (z) { return z.n === x[0]; })[0]; if (!p || !s || s.d.indexOf(p) >= 0) return;
      var i = x[1] ? s.d.indexOf(porId[x[1]]) : -1; s.d.splice(i < 0 ? s.d.length : i + 1, 0, p);
    });
  });
  var unico = function (l) { var v = {}; return l.filter(function (d) { return v[d.id] ? false : v[d.id] = true; }); };
  /* colores de un mismo PEZ (variantes.js): no salen sueltos en la serie, se eligen al abrir su ficha; se marcan con el id "v..." */
  var VAR = {}, VL = [];
  Object.keys(window.PEZ_VARIANTES || {}).forEach(function (k) {
    var p = porId[k]; if (!p) return;
    VAR[k] = window.PEZ_VARIANTES[k].map(function (v) { var x = { id: "v" + v[0], p: p, v: v[1], ve: v[2], y: p.y, s: p.s, f: "img/pez/v/" + v[0] + ".jpg?6" }; porId[x.id] = x; VL.push(x); return x; });
  });
  window.PEZ_2025.forEach(function (d) {
    var c = porId[(window.PEZ_IGUALES || {})[d[0]]]; if (c) { IGUAL["n" + d[0]] = c.id; porId["n" + d[0]] = c; de2025.push(c); return; }
    var x = { id: "n" + d[0], es: d[1], en: d[2], y: "2025", s: null, g: d[3], f: "img/2025/" + cero(d[0], 3) + ".jpg" }; porId[x.id] = x; nuevos.push(x); de2025.push(x);
  });
  Object.keys(window.PEZ_JUNTOS || {}).forEach(function (k) { var c = porId[window.PEZ_JUNTOS[k]]; if (c) { IGUAL[k] = c.id; porId[k] = c; } });
  /* las marcas de una novedad repetida pasan a la ficha de su serie (si una dice "lo tengo", vale esa) */
  var canon = function (o) { var r = {}; Object.keys(o || {}).forEach(function (k) { var c = IGUAL[k] || k; if (r[c] !== "t") r[c] = o[k]; }); return r; };
  var TOTAL = unico(S.reduce(function (a, s) { return a.concat(s.d); }, [])).length;

  /* ---------- fichas que crea cada persona (id "u...", solo en su navegador) ---------- */
  var U = [], KU = "pez-mios", BASE = S.slice(), FOTO = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
  var SINFOTO = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#eef1f9"/><g fill="none" stroke="#9aa6cc" stroke-width="7" stroke-linejoin="round"><rect x="118" y="126" width="64" height="150" rx="8"/><circle cx="150" cy="80" r="48"/></g></svg>');
  function limpiaU(l) {
    return (Array.isArray(l) ? l : []).filter(function (x) { return x && /^u[a-z0-9]+$/.test(x.id) && x.n && x.s && slug(String(x.s)); }).map(function (x) {
      return { id: x.id, n: String(x.n).slice(0, 60), s: String(x.s).slice(0, 50), y: /^\d{4}$/.test(x.y) ? String(x.y) : "", f: FOTO.test(x.f) ? x.f : "" };
    });
  }
  function busca(nom) { var k = slug(nom); if (/^lilo-(y-)?stitch$/.test(k)) k = "stitch"; if (/^(dia-de-la-madre|dia-del-padre|mother-s-day|father-s-day)$/.test(k)) k = "dia-del-padre-madre"; return S.filter(function (s) { return s.k === k || slug(I.serie(s.n, "en")) === k || (s.en && slug(s.en) === k); })[0]; }
  function monta() {
    Object.keys(porId).forEach(function (k) { if (k[0] === "u") delete porId[k]; });
    S = BASE.slice(); S.forEach(function (s) { s.d = s.d.filter(function (d) { return !d.mio; }); });
    U.forEach(function (x) {
      var s = busca(x.s), f = x.f || SINFOTO;
      if (!s) S.push(s = { n: x.s, c: "mios", k: slug(x.s), foto: f, d: [], mio: true });
      s.d.push(porId[x.id] = { id: x.id, n: x.n, en: x.n, y: x.y, s: s, f: f, mio: true });
    });
    S.forEach(function (s) { s.d = s.d.map(function (d, i) { return { d: d, i: i, y: (window.PEZ_ORDEN || {})[d.id] || parseInt(d.y, 10) || 9999 }; }).sort(function (a, b) { return a.y - b.y || a.i - b.i; }).map(function (x) { return x.d; }); });
    if (abierta) abierta = porK(abierta.k) || abierta;
  }

  /* ---------- lo que marca cada persona (se queda en su navegador) ---------- */
  var KEY = "pez-lista-v2", M = {}, lang;
  var leer = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var limpio = function (o) { var r = {}; o = canon(o); Object.keys(o || {}).forEach(function (k) { if (porId[k] && (o[k] === "t" || o[k] === "b")) r[k] = o[k]; }); return r; };
  seguro(function () { U = limpiaU(JSON.parse(leer(KU) || "[]")); monta(); });
  seguro(function () { M = limpio(JSON.parse(leer(KEY) || "{}")); });
  function guarda(callado) { try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (e) { aviso(t("nocabe")); } if (!callado && APP.cambio) APP.cambio(); }
  var cuantos = function (l, e) { return l.filter(function (d) { return M[d.id] === e; }).length; };

  /* ---------- lo que usa cuenta.js para guardar la lista en la cuenta ---------- */
  var modoC = "", APP = window.PEZ_APP = {
    cambio: null, alTraducir: null, canon: canon, limpiaMios: limpiaU, t: function (k, v) { return t(k, v); }, aviso: function (x) { aviso(x); },
    datos: function () { return { lista: Object.assign({}, M), mios: U }; },
    pez: function (id) { var d = porId[id]; return d ? { id: d.id, n: nD(d), f: d.f, s: d.s ? nS(d.s) : nG(d.g), color: d.s ? colorDe(d.s) : { h: "#7ed3d8", oscura: false } } : null; },
    elige: function (q) {
      var k = norm(q || "").trim(), l = unico(S.reduce(function (a, s) { return a.concat(s.d); }, []).concat(nuevos));
      l = k ? l.filter(function (d) { return norm(nD(d) + " " + (d.s ? nS(d.s) : nG(d.g))).indexOf(k) >= 0; }) : l.filter(function (d) { return M[d.id] === "t"; }).concat(l.filter(function (d) { return M[d.id] !== "t"; }));
      return l.slice(0, 60).map(function (d) { return APP.pez(d.id); });
    },
    /* las fichas del catalogo marcadas en una lista ajena, por series */
    marcadas: function (l, e) {
      l = canon(l);
      return unico(orden().reduce(function (a, s) { return a.concat(s.d); }, []).concat(nuevos)).filter(function (d) { return !d.mio && l[d.id] === e; }).concat(e === "b" ? VL.filter(function (d) { return l[d.id] === e; }) : []).map(function (d) { var c = e === "t" && VAR[d.id] ? VAR[d.id].filter(function (x) { return l[x.id] === "t"; }).map(cV) : []; return { n: nD(d) + (c.length ? " · " + c.join("; ") : ""), b: banderas(d.id), f: d.f, y: d.y, s: d.s ? nS(d.s) : nG(d.g) }; });
    },
    cifras: function () {
      var todo = unico(S.reduce(function (a, s) { return a.concat(s.d); }, []).concat(nuevos)), mios = todo.filter(function (d) { return M[d.id] === "t"; });
      var ser = BASE.map(function (s) { var l = s.d.filter(function (d) { return !d.mio; }); return { k: s.k, n: nS(s), f: s.foto, a: cuantos(l, "t"), b: l.length, q: cuantos(l, "b") }; });
      var dec = {}, conAno = mios.filter(function (d) { return parseInt(d.y, 10) > 1900; }).sort(function (a, b) { return parseInt(a.y, 10) - parseInt(b.y, 10); });
      conAno.forEach(function (d) { var x = Math.floor(parseInt(d.y, 10) / 10) * 10; dec[x] = (dec[x] || 0) + 1; });
      return {
        tengo: mios.length, busco: cuantos(todo, "b") + cuantos(VL, "b"), total: TOTAL, cat: mios.filter(function (d) { return d.s && !d.mio; }).length, series: ser.length,
        llenas: ser.filter(function (s) { return s.a === s.b; }).length,
        /* solo cuentan como que faltan los marcados con "Lo busco" */
        casi: ser.filter(function (s) { return s.a && s.q; }).sort(function (x, y) { return x.q - y.q || y.a - x.a; }).slice(0, 3).map(function (s) { return { k: s.k, n: s.n, f: s.f, a: s.a, b: s.a + s.q }; }),
        mas: ser.slice().sort(function (x, y) { return y.a - x.a; })[0], viejo: conAno[0] ? { n: nD(conAno[0]), y: parseInt(conAno[0].y, 10) } : null,
        dec: Object.keys(dec).sort().map(function (x) { return [+x, dec[x]]; })
      };
    },
    pon: function (o) { if (!guardaU(limpiaU(o.mios))) return false; M = limpio(o.lista); guarda(true); if (abierta && !porK(abierta.k)) cerrar(); traduce(); return true; },
    sesion: function (si) { var m = si ? "_con" : "_sin"; if (m !== modoC) { modoC = m; traduce(); } }
  };
  /* otra pestana ha cambiado la lista */
  window.addEventListener("storage", function (e) { if (e.key !== KEY && e.key !== KU) return; seguro(function () { U = limpiaU(JSON.parse(leer(KU) || "[]")); monta(); M = limpio(JSON.parse(leer(KEY) || "{}")); traduce(); }); });

  /* ---------- idioma ---------- */
  lang = leer("pez-idioma") || (/^(es|ca|gl|eu)/i.test(navigator.language || "es") ? "es" : "en");
  if (lang !== "en") lang = "es";
  function t(k, v) { var x = I.ui[lang][k] || k; if (v) Object.keys(v).forEach(function (q) { x = x.replace("{" + q + "}", typeof v[q] === "number" ? v[q].toLocaleString(lang === "es" ? "es-ES" : "en-US", { useGrouping: true }) : v[q]); }); return x; }
  var nS = function (s) { return lang === "en" && s.en ? s.en : I.serie(s.n, lang); };
  var cV = function (d) { return lang === "en" ? d.ve : d.v; };
  var nD = function (d) { return d.v ? (d.solo ? "" : nD(d.p) + " · ") + cV(d) : !d.s ? d[lang] : d.mio ? d.n : lang === "en" && d.en ? d.en : I.nombre(d.n, d.s.n, lang); };
  var delCat = {}; BASE.forEach(function (s) { delCat[s.n] = s; });
  var nG = function (g) { var x = g.split("|"); return delCat[g] ? nS(delCat[g]) : lang === "en" ? x[1] || x[0] : x[0]; };
  /* estas series van siempre al final del catalogo, en este orden; las demas, por abecedario */
  var AL_FINAL = { "Convenciones": 1, "Otros PEZ": 2, "Peluches PEZ": 3, "PEZ gigantes": 4, "PEZ Interactivos": 5, "PEZ Petz": 6 };
  var orden = function () { return S.slice().sort(function (a, b) { return (AL_FINAL[a.n] || 0) - (AL_FINAL[b.n] || 0) || nS(a).localeCompare(nS(b), lang, { numeric: true }); }); };

  var tAv, deshacer = null;
  function aviso(txt, undo) {
    var a = $("#aviso"); a.textContent = txt; deshacer = undo || null;
    if (undo) { var b = document.createElement("button"); b.type = "button"; b.textContent = t("deshacer"); a.appendChild(b); }
    if (a.showPopover) { try { a.hidePopover(); } catch (e) {} a.showPopover(); }
    a.classList.add("ver"); clearTimeout(tAv);
    tAv = setTimeout(cierraAviso, undo ? 7000 : 2600);
  }
  function cierraAviso() { var a = $("#aviso"); a.classList.remove("ver"); try { a.hidePopover(); } catch (e) {} }

  /* ---------- fichas ---------- */
  /* banderitas de donde se vende, sobre la esquina de la foto */
  var conCodigo = function (id) { return !!(window.PEZ_CODIGO || {})[id]; };
  var sinBase = function (id) { return !!(window.PEZ_SINBASE || {})[id]; };
  var exclu = function (id) { return (window.PEZ_EXCLUSIVOS || {})[id]; };
  function banderas(id) {
    var p = (window.PEZ_PAISES || {})[id], k = esc(t("codigo")), b = esc(t("sinbase")), x = exclu(id);
    var ic = (x ? x.split("").map(function (l) { var n = esc(t("exclu_" + l)); return '<img src="img/banderas/exc-' + l + '.svg" width="32" height="32" alt="' + n + '" title="' + n + '">'; }).join("") : "") + (conCodigo(id) ? '<img class="codigo" src="img/banderas/codigo.svg" width="32" height="32" alt="' + k + '" title="' + k + '">' : "") + (sinBase(id) ? '<img class="codigo sinbase" src="img/banderas/sinbase.svg" width="32" height="32" alt="' + b + '" title="' + b + '">' : "");
    return (ic ? '<span class="exclusivo">' + ic + "</span>" : "") + (!p ? "" : '<span class="paises">' + p.split(" ").map(function (x) { var k = esc(t("pais_" + x)); return '<img src="img/banderas/' + x + '.svg" width="39" height="26" alt="' + k + '" title="' + k + '">'; }).join("") + "</span>");
  }
  /* leyenda encima de unas fichas: explica solo los iconos que se ven en ellas (en el movil no hay raton) */
  function leyenda(caja) {
    var p = caja.previousElementSibling, h = ["exc-f", "exc-v", "exc-l", "exc-r", "exc-s", "exc-t", "exc-d", "exc-c", "exc-w", "exc-b", "codigo", "sinbase", "us", "eu", "fr", "jp", "hk", "au"].filter(function (x) { return caja.querySelector('.foto img[src="img/banderas/' + x + '.svg"]'); });
    if (!p || !p.classList.contains("leyenda")) { p = document.createElement("ul"); p.className = "leyenda"; caja.parentNode.insertBefore(p, caja); }
    p.setAttribute("aria-label", t("leyenda")); p.hidden = !h.length;
    p.innerHTML = h.map(function (x) { return '<li><img src="img/banderas/' + x + '.svg" alt="" class="' + (x.length === 2 ? "ban" : "") + '">' + esc(t(x.length === 2 ? "pais_" + x : x.replace("exc-", "exclu_"))) + "</li>"; }).join("");
  }
  window.PEZ_LEYENDA = leyenda;
  function txtCol(id) { var n = VAR[id].length, a = cuantos(VAR[id], "t"); return t("colores") + " · " + (a ? t("deN", { a: a, b: n }) : n); }
  function ficha(d, conSerie, sinAnio) {
    var n = nD(d), e = M[d.id] || "";
    var sub = [conSerie ? (d.s ? nS(d.s) : nG(d.g)) : "", !sinAnio && (d.s || conSerie) ? (d.y ? d.y + ((window.PEZ_ESTIMADOS || {})[d.id] ? " (" + t("estimado") + ")" : "") : t("sinano")) : "", conCodigo(d.id) ? t("con_codigo") : "", sinBase(d.id) ? t("con_sinbase") : "", exclu(d.id) ? exclu(d.id).split("").map(function (l) { return t("exc_" + l); }).join(" · ") : ""].filter(Boolean).join(" · ");
    return '<li class="ficha" data-id="' + d.id + '" data-e="' + e + '"><div class="foto"><img loading="lazy" width="300" height="300" src="' + d.f + '" alt="' + esc(n) + '">' + banderas(d.id) + '</div><div class="dat"><b>' + esc(n) + "</b><span>" + esc(sub) + "</span>" + (d.mio ? '<button type="button" class="enl edita" data-edita="' + d.id + '" aria-label="' + esc(t("editar_a", { n: n })) + '">' + t("editar") + "</button>" : "") + (VAR[d.id] ? '<button type="button" class="enl edita" data-col="' + d.id + '" aria-label="' + esc(t("colores_a", { n: n })) + '">' + txtCol(d.id) + "</button>" : "") + '<div class="marca">' +
      ["t", "b"].map(function (x) { var k = x === "t" ? "tengo" : "busco"; return '<button type="button" data-m="' + x + '" aria-pressed="' + (e === x) + '" aria-label="' + esc(t(k + "_a", { n: n })) + '">' + t(k) + "</button>"; }).join("") + "</div></div></li>";
  }
  function repinta(ids) {
    ids.forEach(function (id) {
      $$('.ficha[data-id="' + id + '"]').forEach(function (li) {
        li.dataset.e = M[id] || ""; li.querySelectorAll("[data-m]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.m === M[id]); });
        var c = li.querySelector("[data-col]"); if (c) c.textContent = txtCol(id);
      });
    });
    cuentas();
  }
  function pon(id, e) {
    var d = porId[id], antes = Object.assign({}, M), toca = [id];
    if (M[id] === e || !e) delete M[id]; else M[id] = e;
    /* quien tiene un color, tiene ese PEZ; y si quita el PEZ, se quitan sus colores */
    if (d && d.v) { if (M[id] === "t") M[d.p.id] = "t"; toca.push(d.p.id); }
    var fuera = VAR[id] && antes[id] === "t" && M[id] !== "t" ? VAR[id].filter(function (x) { return M[x.id] === "t"; }) : [];
    fuera.forEach(function (x) { delete M[x.id]; toca.push(x.id); });
    guarda(); repinta(toca);
    if (fuera.length) aviso(t("col_fuera"), function () { toca.forEach(function (k) { if (antes[k]) M[k] = antes[k]; else delete M[k]; }); guarda(); repinta(toca); });
  }

  /* ---------- ventana para elegir los colores de un PEZ ---------- */
  var dC = $("#colores"), colDe = "";
  function pintaCol() { if (!VAR[colDe]) return; $("#colH").textContent = nD(porId[colDe]); $("#colFichas").innerHTML = VAR[colDe].map(function (x) { return ficha(Object.assign({}, x, { solo: true }), false, true); }).join(""); }
  function colores(id) { colDe = id; pintaCol(); dC.showModal(); dC.scrollTop = 0; $("#colH").focus({ preventScroll: true }); }

  function cuentas() {
    var todos = unico(S.reduce(function (a, s) { return a.concat(s.d); }, [])), hay = Object.keys(M).length, P = todos.concat(nuevos), nt = cuantos(P, "t");
    $("#numLista").hidden = !nt; $("#numLista").textContent = nt;
    $("#verLista").hidden = !hay;
    $$("#balda [data-k]").forEach(function (b) { progreso(b, porK(b.dataset.k)); });
    var nv = delAnio(); $("#novC").textContent = t("nov_c", { a: cuantos(nv, "t"), b: nv.length });
    var p = $("#pestanas").children;
    p[0].textContent = t("t_tengo") + " · " + nt; p[1].textContent = t("t_busco") + " · " + (cuantos(P, "b") + cuantos(VL, "b"));
    if (abierta) { var a = cuantos(abierta.d, "t"); $("#serieN").textContent = t("deN", { a: a, b: abierta.d.length }); $("#serieBar").style.width = 100 * a / abierta.d.length + "%"; }
  }
  function progreso(b, s) {
    var a = cuantos(s.d, "t"); b.classList.toggle("llena", a === s.d.length);
    b.querySelector(".cu").textContent = a ? t("deN", { a: a, b: s.d.length }) : t(s.d.length === 1 ? "disp1" : "dispN", { n: s.d.length });
    b.querySelector("i").style.width = 100 * a / s.d.length + "%";
  }
  var porK = function (k) { return S.filter(function (s) { return s.k === k; })[0]; };

  /* ---------- portada: dispensadores de verdad, distintos en cada visita ---------- */
  function portada() {
    var l = window.PEZ_PORTADA.map(function (x) { return { d: porId[x[0]], w: x[1], h: x[2], r: Math.random() }; }).sort(function (a, b) { return a.r - b.r; });
    var fila = function (xs, c) {
      return '<div class="fila ' + c + '">' + xs.map(function (x, i) {
        return '<a href="#s-' + x.d.s.k + '" data-id="' + x.d.id + '" style="--i:' + Math.abs(i - xs.length / 2) + ";--r:" + (x.w / x.h).toFixed(3) + '"' + (c === "atras" ? ' tabindex="-1" aria-hidden="true"' : "") + '><img src="img/portada/' + x.d.id + '.png" alt=""><span></span></a>';
      }).join("") + "</div>";
    };
    var g = $("#grupo"), tocado = false;
    g.innerHTML = fila(l.slice(24, 48), "atras") + fila(l.slice(0, 24), "delante");
    /* en el movil la fila avanza sola una vez, para que se note que se puede pasar con el dedo */
    ["pointerdown", "touchstart", "wheel", "keydown"].forEach(function (e) { g.addEventListener(e, function () { tocado = true; }, { passive: true }); });
    setTimeout(function () {
      if (tocado || g.scrollLeft || window.scrollY > 200 || g.scrollWidth <= g.clientWidth + 5 || matchMedia("(min-width:761px),(prefers-reduced-motion:reduce)").matches) return;
      g.scrollTo({ left: g.clientWidth, behavior: "smooth" });
    }, 2600);
  }

  /* ---------- estanteria ---------- */
  var cat = "todas", LS = [];
  function balda() {
    var q = norm($("#q").value.trim());
    LS = orden();
    var l = LS.filter(function (s) { return (cat === "todas" || s.c === cat) && (!q || norm(nS(s) + " " + s.n + " " + (s.en || "")).indexOf(q) > -1); });
    var h = q.length < 2 ? [] : unico(LS.reduce(function (a, s) { return cat === "todas" || s.c === cat ? a.concat(s.d) : a; }, [])).filter(function (d) { return norm(nD(d) + " " + d.n + " " + (d.en || "")).indexOf(q) > -1; });
    $("#cuenta").textContent = !l.length && !h.length ? t("sinserie") : t(l.length === 1 ? "serie1" : "serieN", { n: l.length }) + (h.length ? " · " + t(h.length === 1 ? "disp1" : "dispN", { n: h.length }) : "");
    $("#balda").innerHTML = l.map(function (s) {
      return '<li><a href="#s-' + s.k + '" data-k="' + s.k + '"><span class="fig"><img loading="lazy" width="300" height="300" src="' + s.foto + '" alt=""></span><span class="nom">' + esc(nS(s)) + '</span><span class="cu"></span><span class="pista"><i></i></span></a></li>';
    }).join("");
    $("#hallados").hidden = !h.length;
    $("#hallFichas").innerHTML = h.slice(0, 60).map(function (d) { return ficha(d, true); }).join(""); leyenda($("#hallFichas"));
    cuentas();
  }
  function chips() { if (cat === "mios" && !S.some(function (s) { return s.mio; })) cat = "todas"; $("#chips").innerHTML = Object.keys(I.categorias.es).filter(function (k) { return k !== "mios" || S.some(function (s) { return s.mio; }); }).map(function (k) { return '<button type="button" data-c="' + k + '" aria-pressed="' + (k === cat) + '">' + I.categorias[lang][k] + "</button>"; }).join(""); }

  /* ---------- ventana de una serie ---------- */
  var abierta = null, filtro = "", dlg = $("#serie"), foco = null;
  /* cada serie lleva su color arriba; la letra pasa a blanca si el fondo es oscuro */
  function colorDe(s) {
    var C = window.PEZ_COLORES || {}, L = ["#ffb3cf", "#a9dcf5", "#a8dc7a", "#ffae52", "#cdb6f0", "#7ed3d8"], i = 0;
    s.k.split("").forEach(function (x) { i += x.charCodeAt(0); });
    var h = C[s.n] || L[i % L.length], v = [1, 3, 5].map(function (p) { var x = parseInt(h.substr(p, 2), 16) / 255; return x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); });
    return { h: h, oscura: .2126 * v[0] + .7152 * v[1] + .0722 * v[2] < .2 };
  }
  function pintaCab(s) { var c = colorDe(s); dlg.style.setProperty("--serie", c.h); dlg.classList.toggle("oscura", c.oscura); }
  function serie() {
    var s = abierta; if (!s) return;
    pintaCab(s);
    $("#serieH").textContent = nS(s);
    $("#sFiltro").innerHTML = [["", "f_todos"], ["t", "f_tengo"], ["b", "f_busco"], ["0", "f_nada"]].map(function (x) { return '<button type="button" data-f="' + x[0] + '" aria-pressed="' + (x[0] === filtro) + '">' + t(x[1]) + "</button>"; }).join("");
    var l = s.d.filter(function (d) { return !filtro || (filtro === "0" ? !M[d.id] : M[d.id] === filtro); });
    $("#serieFichas").innerHTML = l.map(function (d) { return ficha(d); }).join("") || '<li class="nada">' + t("filtro_v") + "</li>"; leyenda($("#serieFichas"));
    cuentas();
  }
  function ruta() {
    var m = location.hash.match(/^#s-(.+)$/), s = m && porK(decodeURIComponent(m[1]));
    if (s) {
      if (!dlg.open) { foco = document.activeElement; dlg.showModal(); document.documentElement.classList.add("quieto"); }
      abierta = s; filtro = ""; serie(); dlg.scrollTop = 0; $("#serieH").focus({ preventScroll: true });
    } else if (dlg.open) dlg.close();
  }
  function cerrar() { if (dlg.open) dlg.close(); }
  dlg.addEventListener("close", function () {
    var y = window.scrollY; abierta = null; document.documentElement.classList.remove("quieto");
    if (/^#s-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: y, behavior: "instant" }); lista();
    if (foco && foco.isConnected) foco.focus({ preventScroll: true });
  });
  function mueve(n) { var l = LS.length ? LS : orden(), i = l.indexOf(abierta); location.replace("#s-" + l[(i + n + l.length) % l.length].k); }
  function todos(e) {
    var ids = abierta.d.filter(function (d) { return e === "t" ? M[d.id] !== "t" : !M[d.id]; }).map(function (d) { return d.id; }), antes = {};
    if (!ids.length) return;
    ids.forEach(function (id) { antes[id] = M[id]; M[id] = e; }); guarda(); repinta(ids);
    aviso(t(e === "t" ? "hecho_t" : "hecho_b", { n: ids.length }), function () { ids.forEach(function (id) { if (antes[id]) M[id] = antes[id]; else delete M[id]; }); guarda(); repinta(ids); lista(); });
  }

  /* ---------- mi lista ---------- */
  var ver = "t", tope = 48;
  function misDatos() {
    var k = $("#fSerie").value;
    return unico(LS.reduce(function (a, s) { return !k || k === s.k ? a.concat(s.d, ver === "b" ? VL.filter(function (x) { return x.s === s; }) : []) : a; }, []).concat(!k || k === "2025" ? nuevos : [])).filter(function (d) { return M[d.id] === ver; });
  }
  function selector() {
    var v = $("#fSerie").value;
    var con = LS.filter(function (s) { return s.k === v || cuantos(s.d, ver) || ver === "b" && VL.some(function (x) { return x.s === s && M[x.id] === "b"; }); });
    $("#fSerie").innerHTML = '<option value="">' + t("todas") + "</option>" + con.map(function (s) { return '<option value="' + s.k + '">' + esc(nS(s)) + "</option>"; }).join("") + (v === "2025" || cuantos(nuevos, ver) ? '<option value="2025">' + t("nuevo25") + "</option>" : "");
    $("#fSerie").value = v; if ($("#fSerie").selectedIndex < 0) $("#fSerie").value = "";
  }
  function lista() {
    selector(); var l = misDatos();
    $("#misFichas").innerHTML = l.slice(0, tope).map(function (d) { return ficha(d, true); }).join("") || '<li class="nada">' + t((ver === "b" ? "vacio_busco" : "vacio_tengo") + ($("#fSerie").value ? "_s" : "")) + "</li>";
    leyenda($("#misFichas"));
    $("#masLista").hidden = l.length <= tope; $("#masLista").textContent = t("mas", { n: l.length - tope });
    $("#copiar").hidden = !l.length;
  }
  function copiar() {
    var txt = t(ver === "b" ? "cab_busco" : "cab_tengo") + "\n" + misDatos().map(function (d) { return "- " + nD(d) + " (" + (d.s ? nS(d.s) + (d.y ? ", " + d.y : "") : nG(d.g) + ", 2025") + ")"; }).join("\n");
    var viejo = function () { var a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); var ok = document.execCommand("copy"); a.remove(); aviso(t(ok ? "copiada" : "nocopia")); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { aviso(t("copiada")); }, viejo); else viejo();
  }

  /* ---------- novedades ---------- */
  /* primero las series que ya estan en el catalogo, por orden alfabetico, y despues el resto */
  /* 2026 son las mismas fichas de la estanteria (una sola marca) */
  var anio = "2026", todasN = false;
  function delAnio() {
    if (anio === "2025") return de2025;
    return unico(BASE.reduce(function (a, s) { return a.concat(s.d); }, [])).filter(function (d) { return !d.mio && d.y === "2026"; });
  }
  function grupos() {
    var g = {}; delAnio().forEach(function (d) { var k = d.s ? d.s.n : d.g; (g[k] = g[k] || []).push(d); });
    return Object.keys(g).map(function (k) { return { k: k, n: nG(k), s: delCat[k], d: g[k] }; }).sort(function (a, b) { return (a.s ? 0 : 1) - (b.s ? 0 : 1) || a.n.localeCompare(b.n, lang, { numeric: true }); });
  }
  function novedades() {
    var total = delAnio().length;
    $("#novH").textContent = t("nov_h", { y: anio }); $("#novP").textContent = t("nov_p" + anio, { n: total });
    $$("#anios button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.a === anio); });
    var n = 0, l = grupos().filter(function (x) { var ve = todasN || n < 24; n += x.d.length; return ve; });
    $("#nuevos").innerHTML = l.map(function (x) {
      return '<section class="g25" style="--n:' + x.d.length + '"><h3 class="h3">' + (x.s ? '<a href="#s-' + x.s.k + '">' + esc(x.n) + "</a>" : esc(x.n)) + '</h3><ul class="fichas">' + x.d.map(function (d) { return ficha(d, false, true); }).join("") + "</ul></section>";
    }).join("");
    leyenda($("#nuevos"));
    $("#masNov").hidden = todasN; $("#masNov").textContent = t("nov_mas", { n: total });
  }

  /* ---------- crear una ficha ---------- */
  var cre = $("#crear"), FC = $("#fCrear"), editando = null, fotoU = "", leyendo = 0;
  function pintaFoto() { $("#cFoto").src = fotoU || SINFOTO; $("#cQuita").hidden = !fotoU; $("#cElige").textContent = t(fotoU ? "c_otra" : "c_foto"); }
  function crear(id, serieN) {
    var x = U.filter(function (u) { return u.id === id; })[0]; editando = x || null; leyendo++;
    $("#cH").textContent = t(x ? "c_editar" : "crear"); $("#cError").hidden = true; $("#cBorra").hidden = !x;
    FC.reset(); FC.n.value = x ? x.n : ""; FC.s.value = ""; FC.y.value = x ? x.y : ""; FC.m.value = x ? M[x.id] || "" : "t"; fotoU = x ? x.f : "";
    var ab = busca(x ? x.s : serieN || ""), op = function (s) { return '<option value="' + esc(s.k) + '">' + esc(nS(s)) + "</option>"; }, az = S.slice().sort(function (a, b) { return nS(a).localeCompare(nS(b), lang); });
    var mias = az.filter(function (s) { return s.mio; }).map(op).join(""), cat = az.filter(function (s) { return !s.mio; }).map(op).join("");
    FC.sk.innerHTML = '<option value="">' + t("c_s_p") + '</option><option value="+">' + t("c_s_n") + "</option>" + (mias ? '<optgroup label="' + t("c_s_mias") + '">' + mias + "</optgroup>" : "") + '<optgroup label="' + t("c_s_cat") + '">' + cat + "</optgroup>";
    FC.sk.value = ab ? ab.k : ""; serieNueva();
    pintaFoto(); cre.showModal(); FC.n.focus();
  }
  function serieNueva() { var si = FC.sk.value === "+"; $("#cNueva").hidden = !si; return si; }
  function errorC(k) { $("#cError").textContent = t(k); $("#cError").hidden = false; }
  /* la foto se encoge aqui mismo antes de guardarla */
  function achica(file) {
    var u = URL.createObjectURL(file), im = new Image(), yo = ++leyendo;
    im.onload = function () {
      URL.revokeObjectURL(u); if (yo !== leyendo) return;
      var c = document.createElement("canvas"), z = Math.min(1, 300 / Math.max(im.width, im.height)), w = im.width * z, h = im.height * z, x = c.getContext("2d");
      c.width = c.height = 300; x.fillStyle = "#fff"; x.fillRect(0, 0, 300, 300); x.imageSmoothingQuality = "high"; x.drawImage(im, (300 - w) / 2, (300 - h) / 2, w, h);
      fotoU = c.toDataURL("image/jpeg", 0.8); $("#cError").hidden = true; pintaFoto();
    };
    im.onerror = function () { URL.revokeObjectURL(u); if (yo === leyendo) errorC("c_malafoto"); };
    im.src = u;
  }
  function guardaU(l) { try { localStorage.setItem(KU, JSON.stringify(l)); U = l; monta(); return true; } catch (e) { return false; } }
  function guardaFicha(e) {
    e.preventDefault();
    var n = FC.n.value.trim(), sn = FC.sk.value === "+", se = sn ? null : porK(FC.sk.value), s = sn ? FC.s.value.trim() : se ? se.n : "", y = FC.y.value.trim();
    if (!n) { errorC("c_falta_n"); FC.n.focus(); return; }
    if (!slug(s)) { errorC(sn ? "c_falta_sn" : "c_falta_s"); (sn ? FC.s : FC.sk).focus(); return; }
    if (y && !/^(19|20)\d\d$/.test(y)) { errorC("c_mal_y"); FC.y.focus(); return; }
    var b = se || busca(s), x = { id: editando ? editando.id : "u" + Date.now().toString(36), n: n, s: b ? b.n : s, y: y, f: fotoU }, nueva = !editando;
    if (!guardaU(nueva ? U.concat(x) : U.map(function (u) { return u.id === x.id ? x : u; }))) { errorC("c_lleno"); return; }
    if (FC.m.value) M[x.id] = FC.m.value; else delete M[x.id];
    guarda(); cre.close(); traduce();
    if (!abierta || abierta !== porId[x.id].s) location.hash = "s-" + porId[x.id].s.k;
    aviso(t(nueva ? "c_hecha" : "c_cambiada", { n: n }));
  }
  function borraFicha() {
    var x = editando, m = M[x.id], antes = U; if (!guardaU(U.filter(function (u) { return u !== x; }))) return;
    delete M[x.id]; guarda(); cre.close();
    if (abierta && !porK(abierta.k)) cerrar(); traduce();
    aviso(t("c_borrada", { n: x.n }), function () { if (guardaU(antes)) { if (m) M[x.id] = m; guarda(); traduce(); } });
  }

  function traduce() {
    document.documentElement.lang = lang; document.title = t("titulo");
    $$("[data-t]").forEach(function (e) { var k = e.dataset.t; e.innerHTML = t(I.ui[lang][k + modoC] ? k + modoC : k); });
    $$("[data-ta]").forEach(function (e) { e.setAttribute("aria-label", t(e.dataset.ta)); });
    $$("[data-tp]").forEach(function (e) { e.placeholder = t(e.dataset.tp); });
    $$("[data-l]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.l === lang); });
    /* en ingles la portada reserva el mismo hueco que en castellano, para que nada se mueva al cambiar de idioma */
    $("#lead").innerHTML = "<span>" + t("lead", { n: TOTAL }) + "</span>";
    $("h1").dataset.hueco = I.ui.es.h1.replace(/<[^>]+>/g, ""); $("#lead").dataset.hueco = I.ui.es.lead.replace("{n}", TOTAL.toLocaleString("es-ES", { useGrouping: true }));
    $$("#grupo a").forEach(function (a) { var n = nD(porId[a.dataset.id]); a.querySelector("span").textContent = n; a.setAttribute("aria-label", n); });
    chips(); balda(); lista(); novedades(); serie(); if (dC.open) pintaCol(); if (cre.open) pintaFoto(); if (APP.alTraducir) APP.alTraducir();
  }

  seguro(portada);
  $("#tira").innerHTML = Array(12).fill(0).map(function (_, i) { return '<i style="--c:' + ["#e4213b", "#ffd400", "#fff", "#35c5dc"][i % 4] + '"></i>'; }).join("");
  seguro(traduce);

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-m]"); if (b) { pon(b.closest(".ficha").dataset.id, b.dataset.m); return; }
    b = e.target.closest("[data-edita]"); if (b) { crear(b.dataset.edita); return; }
    b = e.target.closest("[data-col]"); if (b) { colores(b.dataset.col); return; }
    b = e.target.closest("[data-crea]"); if (b) { crear(null, abierta ? nS(abierta) : ""); return; }
    b = e.target.closest("[data-l]"); if (b) { lang = b.dataset.l; try { localStorage.setItem("pez-idioma", lang); } catch (x) {} traduce(); }
  });
  $("#colX").addEventListener("click", function () { dC.close(); }); dC.addEventListener("click", function (e) { if (e.target === dC) dC.close(); });
  $("#q").addEventListener("input", balda);
  $("#chips").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); balda(); });
  window.addEventListener("hashchange", ruta);
  $("#cerrar").addEventListener("click", cerrar);
  $("#ant").addEventListener("click", function () { mueve(-1); }); $("#sig").addEventListener("click", function () { mueve(1); });
  $("#sFiltro").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; filtro = b.dataset.f; serie(); var n = $('#sFiltro [data-f="' + filtro + '"]'); if (n) n.focus(); });
  $("#todosT").addEventListener("click", function () { todos("t"); }); $("#todosB").addEventListener("click", function () { todos("b"); });
  $("#aviso").addEventListener("click", function (e) { if (e.target.closest("button") && deshacer) { deshacer(); cierraAviso(); } });
  $("#pestanas").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; ver = b.dataset.v; tope = 48; this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); lista(); });
  $("#fSerie").addEventListener("change", function () { tope = 48; lista(); });
  $("#masLista").addEventListener("click", function () { tope += 96; lista(); });
  $("#masNov").addEventListener("click", function () { todasN = true; novedades(); });
  /* enlaces del menu: van de golpe a su seccion y se recolocan si algo cambia de alto por el camino; "Lo nuevo" abre siempre 2026 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href="#inicio"],a[href="#coleccion"],a[href="#lista"],a[href="#novedades"],a[href="#historia"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var h = document.documentElement, s = $(a.getAttribute("href"));
    if (s.id === "novedades" && anio !== "2026") { anio = "2026"; todasN = false; novedades(); cuentas(); }
    h.style.scrollBehavior = "auto";
    [0, 80, 350].forEach(function (ms) { setTimeout(function () { s.scrollIntoView(); if (ms === 350) h.style.scrollBehavior = ""; }, ms); });
  });
  $("#anios").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.dataset.a === anio) return; anio = b.dataset.a; todasN = false; novedades(); cuentas(); });
  $("#copiar").addEventListener("click", copiar);
  FC.addEventListener("submit", guardaFicha); FC.sk.addEventListener("change", function () { $("#cError").hidden = true; if (serieNueva()) FC.s.focus(); }); $("#cCancela").addEventListener("click", function () { cre.close(); });
  $("#cElige").addEventListener("click", function () { $("#cArchivo").click(); }); $("#cBorra").addEventListener("click", borraFicha);
  $("#cArchivo").addEventListener("change", function () { if (this.files[0]) achica(this.files[0]); this.value = ""; });
  $("#cQuita").addEventListener("click", function () { leyendo++; fotoU = ""; pintaFoto(); $("#cElige").focus(); });
  /* la lista se rehace al volver a ella, no mientras se marca, para que nada salte bajo el dedo */
  $("#guardar").addEventListener("click", function () {
    var a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify({ pez: 2, lista: M, mios: U })], { type: "application/json" }));
    a.href = u; a.download = lang === "es" ? "mis-pez.json" : "my-pez.json"; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
  });
  $("#cargar").addEventListener("click", function () { $("#archivo").click(); });
  $("#archivo").addEventListener("change", function () {
    var f = this.files[0], me = this; if (!f) return;
    f.text().then(function (x) { var o = JSON.parse(x); if (o.pez !== 2) throw 0; var antes = M, antesU = U, mios = limpiaU(o.mios), ids = mios.map(function (x) { return x.id; });
      if (!guardaU(U.filter(function (x) { return ids.indexOf(x.id) < 0; }).concat(mios))) { aviso(t("c_lleno")); return; }
      M = Object.assign({}, M, limpio(o.lista)); guarda(); traduce(); aviso(t("cargada"), function () { guardaU(antesU); M = antes; guarda(); traduce(); }); }).catch(function () { aviso(t("malacopia")); }).then(function () { me.value = ""; });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (x) { if (x[0].isIntersecting && !abierta) lista(); }, { threshold: 0 }).observe($("#lista .cab"));
  seguro(ruta);

  /* mi-coleccion.html abre la pagina con ?mia=1 y trae lo marcado en el Excel, sin pisar cambios */
  if (/[?&]mia=1/.test(location.search)) {
    var g = document.createElement("script"); g.src = "mi-coleccion.js?v=20270108y";
    g.onload = function () {
      var X = window.PEZ_MIA; X.tengo.forEach(function (i) { if (porId[i] && !M[i]) M[i] = "t"; }); X.busco.forEach(function (i) { if (porId[i] && !M[i]) M[i] = "b"; });
      guarda(); history.replaceState(null, "", location.pathname + location.hash); traduce(); aviso(t("mia"));
    };
    document.head.appendChild(g);
  }
})();
