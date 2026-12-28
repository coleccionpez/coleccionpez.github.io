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
    if (D.open && modo !== "nueva") { if (u) abre("dentro"); else if (antes) abre("entrar"); }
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
    for (var i = 0; i < 6; i++) {
      if (mirar && st.rev > 0) {
        r = await db.from("listas").select("rev").eq("user_id", uid).maybeSingle(); if (r.error) throw r.error;
        if (r.data && r.data.rev === st.rev) mirar = false;
      }
      if (mirar) {
        r = await db.from("listas").select("lista,mios,rev").eq("user_id", uid).maybeSingle(); if (r.error) throw r.error;
        var alli = r.data || { lista: {}, mios: [], rev: 0 }; alli.mios = A.limpiaMios(alli.mios); loc = A.datos();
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
    enCurso = vuelta(mirar).then(function () { pinta("a_guardado"); return true; }, function (e) {
      console.warn(e); var lleno = e && (e.code === "23514" || e.code === "lleno"); pinta(lleno ? "a_llena" : "a_sinred"); if (lleno) A.aviso(t("a_llena")); return false;
    }).then(function (ok) { enCurso = null; if (otra) { var o = otra; otra = false; return sinc(o.mirar); } return ok; });
    return enCurso;
  }
  function pinta(k) { estado = k; if (modo === "dentro") $("#aEstado").textContent = k ? t(k) : ""; }

  A.cambio = function () { if (!user) return; clearTimeout(tm); tm = setTimeout(sinc, 1200); };
  window.addEventListener("online", function () { sinc(true); });
  document.addEventListener("visibilitychange", function () { sinc(!document.hidden); });
  window.addEventListener("storage", function (e) { if (e.key === K) st = leeSt(); });

  /* ---------- ventana ---------- */
  function boton() { $("#aBoton").textContent = t(user ? "a_mia" : "a_entrar"); }
  function mal(k) { $("#aError").textContent = k ? t(k) : ""; $("#aError").hidden = !k; }
  function abre(m) {
    modo = m; mal(); $("#aInfo").hidden = true; F.clave.value = ""; F.ok.checked = false;
    D.querySelectorAll("[data-en]").forEach(function (e) { e.hidden = e.dataset.en.split(" ").indexOf(m) < 0; });
    $("#aH").textContent = t("a_h_" + m); $("#aP").textContent = m === "dentro" && user ? t("a_p_dentro", { m: ((user.user_metadata || {}).usuario ? user.user_metadata.usuario + " (" + user.email + ")" : user.email) }) : t("a_p_" + m);
    $("#aVa").textContent = t("a_va_" + m); F.clave.autocomplete = m === "entrar" ? "current-password" : "new-password"; pinta(estado);
    if (!D.open) D.showModal();
    var f = { entrar: F.mail, crear: F.usuario, olvido: F.mail, nueva: F.clave }[m]; if (f) f.focus();
  }
  function info(k) { $("#aInfo").textContent = t(k); $("#aInfo").hidden = false; }
  var ERR = { invalid_credentials: "a_e_mala", user_already_exists: "a_e_existe", email_exists: "a_e_existe", weak_password: "a_e_corta", same_password: "a_e_misma", email_not_confirmed: "a_e_confirma", email_address_invalid: "a_e_mail", validation_failed: "a_e_mail", over_email_send_rate_limit: "a_e_espera", over_request_rate_limit: "a_e_espera" };
  function comprueba(r) { if (r.error) throw r.error; return r.data; }
  async function hace(f) {
    if (ocupado) return; ocupado = true; mal(); D.setAttribute("aria-busy", "true");
    try { await f(); } catch (e) { console.warn(e); mal(ERR[e && e.code] || (e && (e.message === "red" || e.name === "AuthRetryableFetchError") ? "a_e_red" : "a_e_otro")); }
    ocupado = false; D.removeAttribute("aria-busy");
  }
  var vuelve = function () { return /^http/.test(location.protocol) ? location.origin + location.pathname : undefined; };

  F.addEventListener("submit", function (e) {
    e.preventDefault(); var u = F.usuario.value.trim().replace(/\s+/g, " "), m = F.mail.value.trim(), c = F.clave.value;
    if (modo === "crear" && (u.length < 2 || u.length > 30)) { mal("a_e_usuario"); F.usuario.focus(); return; }
    if (modo !== "nueva" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { mal("a_e_mail"); F.mail.focus(); return; }
    if (modo === "entrar" && !c) { mal("a_e_falta"); F.clave.focus(); return; }
    if ((modo === "crear" || modo === "nueva") && c.length < 8) { mal("a_e_corta"); F.clave.focus(); return; }
    if (modo === "crear" && !F.ok.checked) { mal("a_e_ok"); F.ok.focus(); return; }
    hace(async function () {
      await cliente();
      if (modo === "entrar") { comprueba(await db.auth.signInWithPassword({ email: m, password: c })); D.close(); A.aviso(t("a_dentro")); }
      else if (modo === "crear") {
        var r = comprueba(await db.auth.signUp({ email: m, password: c, options: { emailRedirectTo: vuelve(), data: { usuario: u } } }));
        if (r.session) { D.close(); A.aviso(t("a_creada")); } else { abre("entrar"); info("a_mira"); }
      }
      else if (modo === "olvido") { comprueba(await db.auth.resetPasswordForEmail(m, { redirectTo: vuelve() })); abre("entrar"); info("a_mira2"); }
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

  A.alTraducir = function () { boton(); if (D.open) abre(modo); };
  document.documentElement.classList.add("con-cuenta"); $("#aBoton").hidden = $("#aPriv").hidden = false;
  A.sesion(false); boton();
  var hay; try { hay = localStorage.getItem(SESION); } catch (e) {}
  if (hay || /[#&?](access_token|error_code|code)=/.test(location.hash + location.search)) cliente().catch(function () {});
})();
