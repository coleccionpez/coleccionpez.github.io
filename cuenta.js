/* CUENTAS: registro, inicio de sesion y copia de la lista en Supabase.
   La pagina sigue funcionando entera en el navegador; esto solo sincroniza. */
(function () {
  "use strict";
  var C = window.PEZ_CUENTA || {}, A = window.PEZ_APP;
  if (!A || !C.url || !C.clave) return;
  var $ = function (s) { return document.querySelector(s); }, t = A.t;
  var D = $("#cuentaD"), F = $("#fCuenta"), P = $("#privD"), modo = "entrar", user = null, ocupado = false;

  /* ---------- cliente: la libreria se carga solo si hace falta ---------- */
  var LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js", HUELLA = "sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p";
  var SESION = "pez-sesion", pCliente = null, db = null;
  function cliente() {
    return pCliente || (pCliente = new Promise(function (si, no) {
      var s = document.createElement("script"); s.src = LIB; s.integrity = HUELLA; s.crossOrigin = "anonymous";
      s.onload = function () {
        db = window.supabase.createClient(C.url, C.clave, { auth: { storageKey: SESION } });
        /* dentro de este aviso no se puede llamar a Supabase: se deja para despues */
        db.auth.onAuthStateChange(function (que, ses) { setTimeout(function () { cambioSesion(que, ses); }, 0); });
        si(db);
      };
      s.onerror = function () { s.remove(); pCliente = null; no(new Error("red")); };
      document.head.appendChild(s);
    }));
  }
  function cambioSesion(que, ses) {
    var u = ses && ses.user || null, antes = user && user.id;
    user = u; A.sesion(!!u); boton();
    if (que === "PASSWORD_RECOVERY") abre("nueva");
    if (u && u.id !== antes) sinc(true);
    /* salida hecha en otra pestana: alli ya se guardo y se vacio todo */
    if (!u && antes && !leeSt()) { st = null; A.pon({ lista: {}, mios: [] }); }
    if (D.open && modo !== "nueva") { if (u && ["entrar", "crear", "olvido"].indexOf(modo) >= 0) abre("dentro"); else if (!u && antes) abre("entrar"); }
  }

  /* ---------- sincronizar ----------
     st = lo ultimo que se sabe que hay en la cuenta. Comparando con ello se ve que ha cambiado aqui
     y que ha cambiado en otro aparato, y se juntan los dos sin perder nada. */
  var K = "pez-cuenta", st = leeSt(), tm = null, enCurso = null, otra = false, estado = "";
  function leeSt() { try { var x = JSON.parse(localStorage.getItem(K)); return x && x.uid ? x : null; } catch (e) { return null; } }
  function guardaSt() { try { if (st) localStorage.setItem(K, JSON.stringify(st)); else localStorage.removeItem(K); } catch (e) {} }
  function huella(x) { var s = JSON.stringify([x.n, x.s, x.y, x.f]), h = 5381, i; for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return s.length + "." + h; }
  function huellas(l) { var r = {}; l.forEach(function (x) { r[x.id] = huella(x); }); return r; }
  function igual(a, b) { var x = Object.keys(a); return x.length === Object.keys(b).length && x.every(function (k) { return a[k] === b[k]; }); }
  function junta(base, aqui, alli) {
    var r = {}; Object.keys(Object.assign({}, aqui, alli)).forEach(function (k) { var v = aqui[k] !== base[k] ? aqui[k] : alli[k]; if (v) r[k] = v; }); return r;
  }
  function juntaMios(base, aqui, alli) {
    var a = huellas(aqui), b = huellas(alli), q = junta(base, a, b), de = {};
    alli.concat(aqui).forEach(function (x) { if (huella(x) === q[x.id]) de[x.id] = x; });
    return Object.keys(de).map(function (k) { return de[k]; });
  }
  /* marcas de PEZ que esta version de la pagina no conoce: se conservan */
  function conResto(l) { return Object.assign({}, st.resto, l); }

  async function vuelta(mirar) {
    var uid = user.id, r, loc;
    if (!st || st.uid !== uid) {
      if (st) A.pon({ lista: {}, mios: [] }); /* lo que hay aqui es de otra cuenta */
      st = { uid: uid, rev: -1, lista: {}, mios: {}, resto: {} }; mirar = true;
    }
    st.lista = A.canon(st.lista); st.resto = A.canon(st.resto);
    for (var i = 0; i < 6; i++) {
      if (mirar && st.rev > 0) {
        r = await db.from("listas").select("rev").eq("user_id", uid).maybeSingle(); if (r.error) throw r.error;
        if (r.data && r.data.rev === st.rev) mirar = false;
      }
      if (mirar) {
        r = await db.from("listas").select("lista,mios,rev").eq("user_id", uid).maybeSingle(); if (r.error) throw r.error;
        var alli = r.data || { lista: {}, mios: [], rev: 0 }; alli.mios = A.limpiaMios(alli.mios); alli.lista = A.canon(alli.lista); loc = A.datos();
        var lista = junta(st.lista, conResto(loc.lista), alli.lista), mios = juntaMios(st.mios, loc.mios, alli.mios);
        if (!igual(lista, conResto(loc.lista)) || !igual(huellas(mios), huellas(loc.mios))) { if (!A.pon({ lista: lista, mios: mios })) throw { code: "lleno" }; }
        var ya = A.datos().lista, resto = {}; Object.keys(lista).forEach(function (k) { if (!ya[k]) resto[k] = lista[k]; });
        st = { uid: uid, rev: alli.rev, lista: alli.lista, mios: huellas(alli.mios), resto: resto }; guardaSt(); mirar = false;
      }
      loc = A.datos(); var L = conResto(loc.lista), H = huellas(loc.mios), c = {};
      if (!igual(L, st.lista)) c.lista = L;
      if (!igual(H, st.mios)) c.mios = loc.mios;
      if (!c.lista && !c.mios) return;
      c.rev = st.rev + 1;
      if (!st.rev) { c.user_id = uid; r = await db.from("listas").insert(c); if (r.error && r.error.code === "23505") { mirar = true; continue; } }
      else r = await db.from("listas").update(c).eq("user_id", uid).eq("rev", st.rev).select("rev");
      if (r.error) throw r.error;
      if (r.data && !r.data.length) { mirar = true; continue; } /* otro aparato ha guardado antes */
      st.rev = c.rev; st.lista = L; st.mios = H; guardaSt();
    }
    throw new Error("sin acabar");
  }
  /* devuelve true si todo ha quedado guardado en la cuenta */
  function sinc(mirar) {
    clearTimeout(tm); if (!user || !db) return Promise.resolve(false);
    if (enCurso) { otra = otra || { mirar: false }; otra.mirar = otra.mirar || mirar; return enCurso.then(function (ok) { return otra ? sinc(mirar) : ok; }); }
    pinta("a_guardando");
    enCurso = vuelta(mirar).then(function () { pinta("a_guardado"); if (D.open && modo === "dentro") perfil(); return true; }, function (e) {
      console.warn(e); var lleno = e && (e.code === "23514" || e.code === "lleno"); pinta(lleno ? "a_llena" : "a_sinred"); if (lleno) A.aviso(t("a_llena")); return false;
    }).then(function (ok) { enCurso = null; if (otra) { var o = otra; otra = false; return sinc(o.mirar); } return ok; });
    return enCurso;
  }
  function pinta(k) { estado = k; if (modo === "dentro") $("#aEstado").textContent = k ? t(k) : ""; }

  /* quien marca sin cuenta ve una sola vez la invitacion a registrarse; puede seguir marcando igual */
  var IK = "pez-invitado", I = $("#invita"), tI;
  function invita() {
    try { if (localStorage.getItem(IK) || localStorage.getItem(SESION)) return; } catch (e) { return; }
    clearTimeout(tI); tI = setTimeout(function () {
      if (user || I.open || D.open || !Object.keys(A.datos().lista).length || $("#aviso.ver button")) return;
      try { localStorage.setItem(IK, "1"); } catch (e) {}
      I.showModal();
    }, 500);
  }
  $("#iCrea").addEventListener("click", function () { I.close(); abre("crear"); cliente().catch(function () {}); });
  $("#iNo").addEventListener("click", function () { I.close(); });
  A.cambio = function () { if (!user) { invita(); return; } clearTimeout(tm); tm = setTimeout(sinc, 1200); };
  window.addEventListener("online", function () { sinc(true); });
  document.addEventListener("visibilitychange", function () { sinc(!document.hidden); });
  window.addEventListener("storage", function (e) { if (e.key === K) st = leeSt(); });

  /* ---------- ventana ---------- */
  function meta() { return user && user.user_metadata || {}; }
  function avatar() { return A.pez(String(meta().avatar || "")) || A.pez("228"); }
  /* cara: busca donde esta el muneco en la foto y ensena la cabeza, no el dispensador entero */
  var caras = {}, ENC = window.PEZ_ENCUADRES || {};
  function recorte(x, y, l) { var z = 1 - l; if (Math.abs(z) < .005) z = .005; return { backgroundSize: 100 / l + "%", backgroundPosition: 100 * (x - l / 2) / z + "% " + 100 * (y - l / 2) / z + "%" }; }
  function cara(el, f) {
    el.style.backgroundImage = "url(\"" + f + "\")"; el.dataset.f = f;
    var e = ENC[f.split("?")[0]]; if (!caras[f] && e) caras[f] = recorte(e[0] / 1000, e[1] / 1000, e[2] / 1000);
    if (caras[f]) { Object.assign(el.style, caras[f]); return; }
    Object.assign(el.style, { backgroundSize: "contain", backgroundPosition: "50% 50%" });
    var im = new Image(); im.onload = function () {
      try {
        var n = 100, c = document.createElement("canvas"), g = c.getContext("2d"), x0 = n, y0 = n, x1 = 0, y1 = 0, iz = [], de = []; c.width = c.height = n;
        g.fillStyle = "#fff"; g.fillRect(0, 0, n, n); g.drawImage(im, 0, 0, n, n); var p = g.getImageData(0, 0, n, n).data;
        for (var i = 0; i < n * n; i++) if (Math.min(p[4 * i], p[4 * i + 1], p[4 * i + 2]) < 232) { var x = i % n, y = (i - x) / n; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (iz[y] === undefined) iz[y] = x; de[y] = x; }
        if (x1 <= x0) return;
        /* el tubo es la parte estrecha de abajo; la cabeza acaba donde se ensancha */
        var w = x1 - x0 + 1, h = y1 - y0 + 1, an = function (y) { return iz[y] === undefined ? n : de[y] - iz[y] + 1; }, tubo = n, yt = y1, yy;
        for (yy = y1; yy > y1 - h * .2; yy--) if (an(yy) < tubo) { tubo = an(yy); yt = yy; }
        for (yy = yt; yy > y0 && an(yy) <= tubo * 1.3; yy--);
        if (yy > y0 + h * .15 && tubo < w * .8) h = yy - y0 + 1; else if (h > w * 1.6) h = w;
        x0 = n; x1 = 0; for (yy = y0; yy < y0 + h; yy++) if (iz[yy] !== undefined) { x0 = Math.min(x0, iz[yy]); x1 = Math.max(x1, de[yy]); } w = x1 - x0 + 1;
        var l = Math.min(n - 1, Math.max(w, h) * 1.16), cx = x0 + w / 2 - l / 2, cy = y0 + h / 2 - l / 2;
        caras[f] = { backgroundSize: 100 * n / l + "%", backgroundPosition: 100 * cx / (n - l) + "% " + 100 * cy / (n - l) + "%" };
        if (el.dataset.f === f) Object.assign(el.style, caras[f]);
      } catch (e) {}
    }; im.src = f;
  }
  function boton() {
    var b = $("#aBoton"); b.textContent = ""; b.classList.toggle("con-cara", !!user); b.setAttribute("aria-label", t(user ? "a_mia" : "a_entrar"));
    if (user) { var s = document.createElement("span"); s.className = "cara"; cara(s, avatar().f); b.appendChild(s); }
    var x = document.createElement("span"); x.className = "a-txt"; x.textContent = t(user ? "a_mia" : "a_entrar"); b.appendChild(x);
  }

  /* ---------- mi cuenta: avatar y cifras ---------- */
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  function perfil() {
    var a = avatar(), c = A.cifras(), pc = 100 * c.cat / c.total, h; D.style.setProperty("--serie", a.color.h); D.classList.toggle("oscura", a.color.oscura);
    cara($("#pCara"), a.f); $("#pCara").setAttribute("aria-label", a.n);
    h = "<dl class=\"p-num\"><div><dd>" + t("p_n", { n: c.tengo }) + "</dd><dt>" + t("p_tengo") + "</dt></div><div><dd>" + t("p_n", { n: c.busco }) + "</dd><dt>" + t("p_busco") + "</dt></div><div><dd>" + t("p_n", { n: c.llenas }) + "</dd><dt>" + t(c.llenas === 1 ? "p_llena" : "p_llenas") + "</dt></div></dl>";
    /* de lo que esta persona colecciona: los que tiene sobre los que tiene mas los que busca */
    var q = c.tengo + c.busco, pq = q ? 100 * c.tengo / q : 0;
    if (c.busco) h += "<div class=\"p-total\"><span class=\"pista\"><i style=\"width:" + pq + "%\"></i></span><p>" + t("p_pct_b", { p: pq && pq < 1 ? "<1" : pq > 99 ? 99 : Math.round(pq), a: c.tengo, n: q }).replace("<1", "&lt;1") + "</p></div>";
    h += "<div class=\"p-total\"><span class=\"pista\"><i style=\"width:" + pc + "%\"></i></span><p>" + t("p_pct", { p: pc && pc < 1 ? "<1" : Math.round(pc), n: c.total }).replace("<1", "&lt;1") + "</p></div>";
    if (!c.tengo) h += "<p class=\"a-info\">" + t("p_vacio") + "</p>";
    if (c.casi.length) h += "<section><h3>" + t("p_casi") + "</h3><ul class=\"p-casi\">" + c.casi.map(function (s) {
      return "<li><a href=\"#s-" + esc(s.k) + "\"><img src=\"" + esc(s.f) + "\" alt=\"\" width=\"64\" height=\"64\"><span><b>" + esc(s.n) + "</b><span class=\"pista\"><i style=\"width:" + 100 * s.a / s.b + "%\"></i></span><small>" + t(s.b - s.a === 1 ? "p_falta1" : "p_faltan", { n: s.b - s.a, a: s.a, b: s.b }) + "</small></span></a></li>";
    }).join("") + "</ul></section>";
    if (c.dec.length) { var mx = Math.max.apply(null, c.dec.map(function (x) { return x[1]; }));
      h += "<section><h3>" + t("p_dec") + "</h3><ul class=\"p-dec\">" + c.dec.map(function (x) { return "<li><span>" + t("p_anos", { d: x[0] < 2000 ? String(x[0]).slice(2) : String(x[0]), D: String(x[0]) }) + "</span><i style=\"--v:" + x[1] / mx + "\"></i><b>" + x[1] + "</b></li>"; }).join("") + "</ul></section>"; }
    if (c.viejo) h += "<ul class=\"p-mas\"><li>" + t("p_viejo", { p: "<b>" + esc(c.viejo.n) + "</b>", y: String(c.viejo.y) }) + "</li>" + (c.mas && c.mas.a ? "<li>" + t("p_fav", { p: "<b>" + esc(c.mas.n) + "</b>", n: c.mas.a }) + "</li>" : "") + "</ul>";
    $("#pDatos").innerHTML = h;
  }
  function rejilla() {
    var l = A.elige($("#pQ").value), g = $("#pRejilla"), yo = avatar().id; g.textContent = "";
    l.forEach(function (d) {
      var b = document.createElement("button"), s = document.createElement("span"), n = document.createElement("small"); b.type = "button"; b.dataset.av = d.id; b.title = d.n + " · " + d.s; b.setAttribute("aria-pressed", d.id === yo);
      s.className = "cara"; cara(s, d.f); n.textContent = d.n; b.appendChild(s); b.appendChild(n); g.appendChild(b);
    });
    if (!l.length) g.textContent = t("p_nada");
  }
  $("#pQ").addEventListener("input", rejilla);
  $("#pRejilla").addEventListener("click", function (e) {
    var b = e.target.closest("[data-av]"); if (!b) return;
    hace(async function () { user = comprueba(await db.auth.updateUser({ data: { avatar: b.dataset.av } })).user; boton(); abre("dentro"); });
  });
  $("#pDatos").addEventListener("click", function (e) { if (e.target.closest("a")) D.close(); });
  function mal(k) { $("#aError").textContent = k ? t(k) : ""; $("#aError").hidden = !k; }
  function abre(m) {
    modo = m; mal(); $("#aInfo").hidden = true; F.clave.value = ""; F.ok.checked = false; if (m === "nombre") F.usuario.value = meta().usuario || "";
    D.querySelectorAll("[data-en]").forEach(function (e) { e.hidden = e.dataset.en.split(" ").indexOf(m) < 0; });
    var yo = m === "dentro" && user; $("#aH").textContent = yo && meta().usuario || t("a_h_" + m); $("#aP").textContent = yo ? user.email : t("a_p_" + m);
    D.classList.toggle("perfil", !!yo); D.classList.toggle("eligiendo", m === "avatar"); if (yo) perfil(); if (m === "avatar") { $("#pQ").value = ""; rejilla(); }
    $("#aVa").textContent = t("a_va_" + m); F.clave.autocomplete = m === "entrar" ? "current-password" : "new-password"; pinta(estado);
    if (!D.open) D.showModal(); D.scrollTop = 0;
    var f = { entrar: F.mail, crear: F.usuario, olvido: F.mail, nueva: F.clave, nombre: F.usuario }[m]; if (f) f.focus(); if (m === "nombre") f.select();
  }
  function info(k) { $("#aInfo").textContent = t(k); $("#aInfo").hidden = false; }
  /* la sesion se cerro desde otro sitio (al cambiar la contrasena, por ejemplo): se pide entrar otra vez y la lista no se toca */
  async function caducada() { user = null; try { await db.auth.signOut({ scope: "local" }); } catch (e) {} A.sesion(false); boton(); abre("entrar"); info("a_caducada"); }
  var ERR = { invalid_credentials: "a_e_mala", user_already_exists: "a_e_existe", email_exists: "a_e_existe", weak_password: "a_e_corta", same_password: "a_e_misma", email_not_confirmed: "a_e_confirma", email_address_invalid: "a_e_mail", validation_failed: "a_e_mail", over_email_send_rate_limit: "a_e_espera", over_request_rate_limit: "a_e_espera" };
  function comprueba(r) { if (r.error) throw r.error; return r.data; }
  async function hace(f) {
    if (ocupado) return; ocupado = true; mal(); D.setAttribute("aria-busy", "true");
    try { await f(); } catch (e) { console.warn(e);
      if (e && (e.name === "AuthSessionMissingError" || e.code === "session_not_found")) await caducada(); else mal(ERR[e && e.code] || (e && (e.message === "red" || e.name === "AuthRetryableFetchError") ? "a_e_red" : "a_e_otro")); }
    ocupado = false; D.removeAttribute("aria-busy");
  }
  /* ---------- compartir: un enlace publico, solo para mirar ---------- */
  var codigo = "";
  function enlace() { return location.origin + location.pathname + "?e=" + codigo; }
  function pintaCmp() {
    $("#cmpNo").hidden = !!codigo; $("#cmpSi").hidden = !codigo;
    if (codigo) { $("#cmpUrl").value = enlace(); $("#cmpVer").href = enlace(); $("#cmpMandar").hidden = !navigator.share; }
  }
  function compartir() {
    abre("compartir"); $("#cmpNo").hidden = $("#cmpSi").hidden = true;
    return hace(async function () { var r = comprueba(await db.from("compartidas").select("codigo").eq("user_id", user.id).maybeSingle()); codigo = r ? r.codigo : ""; pintaCmp(); });
  }
  D.addEventListener("click", function (e) { if (e.target.closest("[data-comparte]") && !ocupado) compartir(); });
  $("#compartir").addEventListener("click", async function () {
    var s = null; try { s = localStorage.getItem(SESION); } catch (e) {}
    if (!user && s) try { await cliente(); var x = await db.auth.getSession(); if (x.data.session) { user = x.data.session.user; A.sesion(true); boton(); sinc(true); } } catch (e) { A.aviso(t("a_e_red")); return; }
    if (user) compartir(); else { abre(leeSt() ? "entrar" : "crear"); info(leeSt() ? "cmp_entra" : "cmp_sin"); cliente().catch(function () {}); }
  });
  $("#cmpCrea").addEventListener("click", function () { hace(async function () {
    if (!await sinc(false)) throw new Error("red");
    codigo = comprueba(await db.from("compartidas").insert({ user_id: user.id }).select("codigo").single()).codigo; pintaCmp(); info("cmp_hecho");
  }); });
  $("#cmpCopia").addEventListener("click", function () {
    var i = $("#cmpUrl"); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).then(function () { info("cmp_copiado"); }, function () { i.focus(); i.select(); info("cmp_nocopia"); });
  });
  $("#cmpMandar").addEventListener("click", function () { navigator.share({ title: t("cmp_de", { n: meta().usuario || "PEZ" }), url: enlace() }).catch(function () {}); });
  $("#cmpQuita").addEventListener("click", function () { hace(async function () { comprueba(await db.from("compartidas").delete().eq("user_id", user.id)); codigo = ""; pintaCmp(); info("cmp_quitado"); }); });

  /* la estanteria de otra persona: se abre con ?e=codigo y no deja tocar nada */
  var Z = $("#ajena"), otro = null, zv = "t", ztope = 48;
  function pintaZ() {
    if (!otro) return; var a = A.pez(String(otro.avatar || "")) || A.pez("228"), T = A.marcadas(otro.lista, "t"), B = A.marcadas(otro.lista, "b"), l = zv === "t" ? T : B, k = $("#zSerie").value;
    Z.style.setProperty("--serie", a.color.h); Z.classList.toggle("oscura", a.color.oscura); cara($("#zCara"), a.f); $("#zCara").hidden = false;
    $("#zH").textContent = otro.usuario ? t("cmp_de", { n: otro.usuario }) : t("cmp_de0");
    var nq = T.length + B.length, pq = nq ? 100 * T.length / nq : 0, pt = pq && pq < 1 ? "<1" : B.length && pq > 99 ? 99 : Math.round(pq);
    $("#zNum").innerHTML = nq ? "<dl class=\"p-num\"><div><dd>" + t("p_n", { n: T.length }) + "</dd><dt>" + t("cmp_tiene").toLowerCase() + "</dt></div><div><dd>" + t("p_n", { n: B.length }) + "</dd><dt>" + t("cmp_busca").toLowerCase() + "</dt></div>" + (B.length ? "<div><dd>" + esc(t("cmp_por", { p: pt })) + "</dd><dt>" + t("cmp_col") + "</dt></div>" : "") + "</dl>" + (B.length ? "<span class=\"pista\"><i style=\"width:" + pq + "%\"></i></span>" : "") : "";
    $("#zTabs").innerHTML = [["t", "cmp_tiene", T], ["b", "cmp_busca", B]].map(function (x) { return "<button type=\"button\" data-v=\"" + x[0] + "\" aria-pressed=\"" + (x[0] === zv) + "\">" + t(x[1]) + "</button>"; }).join("");
    var ser = T.concat(B).map(function (d) { return d.s; }).filter(function (s, i, y) { return y.indexOf(s) === i; }).sort(function (x, y) { return x.localeCompare(y); });
    $("#zSerie").innerHTML = "<option value=\"\">" + t("todas") + "</option>" + ser.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join(""); $("#zSerie").value = k; if ($("#zSerie").selectedIndex < 0) $("#zSerie").value = k = "";
    $("#zFiltros").hidden = false; if (k) l = l.filter(function (d) { return d.s === k; });
    $("#zFichas").innerHTML = l.slice(0, ztope).map(function (d) { return "<li class=\"ficha\"><div class=\"foto\"><img loading=\"lazy\" width=\"300\" height=\"300\" src=\"" + esc(d.f) + "\" alt=\"\">" + d.b + "</div><div class=\"dat\"><b>" + esc(d.n) + "</b><span>" + esc(d.s + " · " + (d.y || t("sinano"))) + "</span></div></li>"; }).join("") || "<li class=\"nada\">" + t("cmp_vacio") + "</li>"; if (window.PEZ_LEYENDA) window.PEZ_LEYENDA($("#zFichas"));
    $("#zMas").hidden = l.length <= ztope; $("#zMas").textContent = t("mas", { n: l.length - ztope });
  }
  function abreZ(cod) {
    var m = document.createElement("meta"); m.name = "robots"; m.content = "noindex"; document.head.appendChild(m);
    $("#zH").textContent = t("cmp_abre"); Z.showModal();
    fetch(C.url + "/rest/v1/rpc/ver_estanteria", { method: "POST", headers: { apikey: C.clave, "Content-Type": "application/json" }, body: JSON.stringify({ c: cod }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (x) { if (!x) { $("#zH").textContent = t("cmp_roto"); return; } otro = x; otro.lista = x.lista || {}; pintaZ(); Z.scrollTop = 0; }, function () { $("#zH").textContent = t("cmp_red"); });
  }
  $("#zTabs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { zv = b.dataset.v; ztope = 48; pintaZ(); } });
  $("#zSerie").addEventListener("change", function () { ztope = 48; pintaZ(); });
  $("#zMas").addEventListener("click", function () { ztope += 48; pintaZ(); });
  $("#zCierra").addEventListener("click", function () { Z.close(); });
  Z.addEventListener("close", function () { history.replaceState(null, "", location.pathname + location.hash); });
  var ze = /[?&]e=([0-9a-f]{20})(?:&|$)/.exec(location.search); if (ze) abreZ(ze[1]);

  var vuelve = function () { return /^http/.test(location.protocol) ? location.origin + location.pathname : undefined; };

  F.addEventListener("submit", function (e) {
    e.preventDefault(); if (["entrar", "crear", "olvido", "nueva", "nombre"].indexOf(modo) < 0) return; var u = F.usuario.value.trim().replace(/\s+/g, " "), m = F.mail.value.trim(), c = F.clave.value;
    if ((modo === "crear" || modo === "nombre") && (u.length < 2 || u.length > 30)) { mal("a_e_usuario"); F.usuario.focus(); return; }
    if (modo !== "nueva" && modo !== "nombre" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { mal("a_e_mail"); F.mail.focus(); return; }
    if (modo === "entrar" && !c) { mal("a_e_falta"); F.clave.focus(); return; }
    if ((modo === "crear" || modo === "nueva") && c.length < 8) { mal("a_e_corta"); F.clave.focus(); return; }
    if (modo === "crear" && !F.ok.checked) { mal("a_e_ok"); F.ok.focus(); return; }
    hace(async function () {
      await cliente();
      if (modo === "entrar") { comprueba(await db.auth.signInWithPassword({ email: m, password: c })); D.close(); A.aviso(t("a_dentro")); }
      else if (modo === "crear") {
        var r = comprueba(await db.auth.signUp({ email: m, password: c, options: { emailRedirectTo: vuelve(), data: { usuario: u, display_name: u } } }));
        if (r.session) { D.close(); A.aviso(t("a_creada")); } else { abre("entrar"); info("a_mira"); }
      }
      else if (modo === "olvido") { comprueba(await db.auth.resetPasswordForEmail(m, { redirectTo: vuelve() })); abre("entrar"); info("a_mira2"); }
      else if (modo === "nombre") { if (u !== meta().usuario) user = comprueba(await db.auth.updateUser({ data: { usuario: u, display_name: u } })).user; boton(); abre("dentro"); info("a_renombrada"); }
      else if (modo === "nueva") { comprueba(await db.auth.updateUser({ password: c })); D.close(); A.aviso(t("a_cambiada")); }
    });
  });
  D.addEventListener("click", function (e) { var b = e.target.closest("[data-ir]"); if (!b || ocupado) return; if (b.dataset.ir === "olvido" && !C.correos) { abre("entrar"); $("#aInfo").textContent = t("a_sincorreo", { c: C.contacto }); $("#aInfo").hidden = false; } else abre(b.dataset.ir); });
  $("#aCierra").addEventListener("click", function () { D.close(); });
  $("#aSal").addEventListener("click", function () {
    hace(async function () {
      if (!await sinc(false)) { mal("a_e_salir"); return; }
      st = null; guardaSt(); comprueba(await db.auth.signOut({ scope: "local" }));
      A.pon({ lista: {}, mios: [] }); D.close(); A.aviso(t("a_fuera"));
    });
  });
  $("#aBorra").addEventListener("click", function () {
    hace(async function () {
      clearTimeout(tm); if (enCurso) await enCurso;
      comprueba(await db.rpc("borrar_mi_cuenta"));
      user = null; st = null; guardaSt(); await db.auth.signOut({ scope: "local" });
      A.sesion(false); boton(); D.close(); A.aviso(t("a_borrada"));
    });
  });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-priv]")) { $("#privC").innerHTML = t("priv", { c: C.contacto }); P.showModal(); P.scrollTop = 0; } });
  $("#pCierra").addEventListener("click", function () { P.close(); });
  $("#aBoton").addEventListener("click", function () { abre(user ? "dentro" : "entrar"); cliente().catch(function () {}); });

  A.alTraducir = function () { boton(); if (D.open) { abre(modo); if (modo === "compartir") pintaCmp(); } if (Z.open) pintaZ(); };
  document.documentElement.classList.add("con-cuenta"); $("#aBoton").hidden = $("#aPriv").hidden = $("#compartir").hidden = false;
  A.sesion(false); boton();
  var hay; try { hay = localStorage.getItem(SESION); } catch (e) {}
  if (hay || /[#&?](access_token|error_code|code)=/.test(location.hash + location.search)) cliente().catch(function () {});
})();
