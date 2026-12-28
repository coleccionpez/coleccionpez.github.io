/* TEXTOS EN CASTELLANO E INGLES. Para cambiar una frase, cambiala aqui en los dos idiomas. */
(function () {
  "use strict";
  var ui = {
    es: {
      lis_p_sin: "Todo lo que vas marcando se junta aquí. Se guarda en este navegador; con una cuenta lo ves en cualquier aparato.", lis_p_con: "Todo lo que vas marcando se junta aquí y se guarda en tu cuenta.", c_nota_con: "Se guarda en tu cuenta. Las demás personas no la ven.",
      cmp_b: "Compartir mi estantería", a_h_compartir: "Comparte tu estantería", a_p_compartir: "Quien tenga el enlace verá tu nombre de usuario, tu avatar, los PEZ que tienes, los que buscas y tus estadísticas. No verá tu correo ni las fichas que has creado, y no puede cambiar nada.", a_va_compartir: "", cmp_crea: "Crear el enlace", cmp_l: "Tu enlace", cmp_copia: "Copiar enlace", cmp_manda: "Enviar", cmp_ver: "Ver cómo queda", cmp_quita: "Dejar de compartir", cmp_vuelve: "Volver a mi cuenta", cmp_hecho: "Enlace creado. Siempre enseña tu estantería al día.", cmp_copiado: "Enlace copiado.", cmp_nocopia: "No se ha podido copiar solo. Cópialo tú desde la casilla.", cmp_quitado: "Ya no se comparte: el enlace ha dejado de funcionar.", cmp_entra: "Entra en tu cuenta para compartir tu estantería.", cmp_sin: "Para compartir tu estantería necesitas una cuenta.", cmp_de: "Estantería de {n}", cmp_de0: "Estantería compartida", cmp_por: "{p} %", cmp_col: "de su colección", cmp_tiene: "Tiene", cmp_busca: "Busca", cmp_abre: "Abriendo la estantería…", cmp_roto: "Este enlace ya no funciona", cmp_red: "No se ha podido abrir. Prueba otra vez.", cmp_vacio: "No hay ninguno.", i_h: "No pierdas tu estantería", i_p: "Lo que marques se guarda solo en este dispositivo. Regístrate gratis para no perder tu estantería y verla desde cualquier sitio.", i_crea: "Crear cuenta", i_no: "Ahora no", a_entrar: "Entrar", a_mia: "Mi cuenta", a_caducada: "Tu sesión se ha cerrado, por ejemplo porque has cambiado la contraseña. Entra otra vez: tu estantería sigue aquí.", a_a_avatar: "Cambiar avatar", a_h_avatar: "Elige tu avatar", a_p_avatar: "Primero salen los PEZ que tienes. Busca cualquier otro por nombre o serie.",
      p_busca: "Buscar un PEZ", p_nada: "No hay ningún PEZ con ese nombre.", p_n: "{n}", p_tengo: "tienes", p_busco: "buscas", p_llena: "serie completa", p_llenas: "series completas", p_pct_b: "Tienes el <b>{p} %</b> de tu colección: {a} de {n}, contando los que buscas", p_pct: "Tienes el {p} % de los {n} PEZ del catálogo", p_vacio: "Marca tu primer PEZ con «Lo tengo» y aquí verás tus cifras.",
      p_casi: "Te falta poco", p_falta1: "Te falta 1 · {a} de {b}", p_faltan: "Te faltan {n} · {a} de {b}", p_dec: "Tus PEZ por década", p_anos: "Años {d}", p_viejo: "El más antiguo: {p}, de {y}", p_fav: "La serie con más: {p}, con {n}",
      a_usuario: "Nombre de usuario", a_mail: "Correo", a_clave: "Contraseña", a_cierra: "Cerrar", a_salir: "Cerrar sesión",
      a_h_entrar: "Entra en tu cuenta", a_p_entrar: "Lo que ya hayas marcado en este navegador se suma a tu cuenta.", a_va_entrar: "Entrar",
      a_h_crear: "Crea tu cuenta", a_p_crear: "Para guardar tu colección y verla en cualquier aparato. Lo que ya has marcado se queda.", a_va_crear: "Crear la cuenta",
      a_h_olvido: "Recuperar la contraseña", a_p_olvido: "Escribe tu correo y te mandamos un enlace para poner otra.", a_va_olvido: "Mandar el enlace",
      a_a_nombre: "Cambiar nombre", a_h_nombre: "Cambia tu nombre", a_p_nombre: "Es el nombre que sale en tu cuenta. Sigues entrando con tu correo.", a_va_nombre: "Guardar el nombre", a_renombrada: "Nombre cambiado.", a_h_nueva: "Contraseña nueva", a_p_nueva: "Al menos 8 caracteres.", a_va_nueva: "Guardar la contraseña",
      a_h_dentro: "Tu cuenta", a_p_dentro: "Has entrado como {m}.", a_h_borrar: "¿Borrar tu cuenta?", a_p_borrar: "Se borran tu usuario, tu correo, tu estantería y tus fichas de la cuenta. No se puede deshacer. Lo marcado se queda solo en este navegador.", a_borra: "Sí, borrar mi cuenta",
      a_a_crear: "Crear una cuenta", a_a_olvido: "He olvidado la contraseña", a_a_entrar: "Ya tengo cuenta", a_a_nueva: "Cambiar la contraseña", a_a_borrar: "Borrar mi cuenta", a_ok: "Tengo 14 años o más y he leído el aviso de privacidad.",
      a_guardando: "Guardando…", a_guardado: "Tu estantería está guardada en tu cuenta.", a_sinred: "Ahora no se puede guardar en tu cuenta. Tus cambios siguen en este navegador y se volverá a intentar.", a_llena: "Tu cuenta está llena. Borra alguna ficha tuya o quítale la foto.",
      a_dentro: "Has entrado. Tu estantería se guarda en tu cuenta", a_creada: "Cuenta creada. Tu estantería se guarda en ella", a_fuera: "Has cerrado la sesión", a_cambiada: "Contraseña cambiada", a_borrada: "Cuenta borrada", a_mira: "Mira tu correo: te hemos mandado un enlace para confirmar la cuenta.", a_sincorreo: "Escríbenos a {c} desde el correo de tu cuenta y te ayudamos a volver a entrar.", a_mira2: "Si ese correo tiene cuenta, te llegará un enlace para cambiar la contraseña.",
      a_e_usuario: "El nombre de usuario necesita de 2 a 30 letras.", a_e_mail: "Ese correo no parece correcto.", a_e_falta: "Escribe tu contraseña.", a_e_corta: "La contraseña necesita al menos 8 caracteres.", a_e_ok: "Marca la casilla para crear la cuenta.", a_e_mala: "El correo o la contraseña no son correctos.", a_e_existe: "Ese correo ya tiene cuenta. Entra con ella.", a_e_misma: "Esa ya es tu contraseña. Escribe otra.", a_e_confirma: "Falta confirmar la cuenta. Mira tu correo.", a_e_espera: "Demasiados intentos seguidos. Prueba dentro de un rato.", a_e_red: "No hay conexión con las cuentas. Prueba otra vez.", a_e_otro: "Algo ha fallado. Prueba otra vez.", a_e_salir: "Hay cambios sin guardar en tu cuenta. Comprueba la conexión y vuelve a cerrar sesión.",
      priv_l: "Aviso de privacidad", priv: "<p><b>Qué se guarda.</b> Si creas una cuenta: tu nombre de usuario, tu correo, tu contraseña cifrada, los PEZ que marcas y las fichas que creas, con sus fotos. Si no la creas, todo se queda en tu navegador.</p><p><b>Para qué.</b> Solo para que puedas entrar y ver tu colección en cualquier aparato. No se vende ni se usa para publicidad.</p><p><b>Quién lo ve.</b> Las demás personas no ven tu estantería, salvo que tú crees un enlace para compartirla. Con ese enlace se ven tu nombre de usuario, tu avatar, los PEZ que tienes, los que buscas y tus estadísticas; nunca tu correo ni las fichas que creas. Puedes quitarlo cuando quieras en «Mi cuenta». Quien lleva esta página puede acceder a los datos para mantenerla.</p><p><b>Dónde.</b> En Supabase, el servicio que guarda las cuentas. Si pides cambiar la contraseña, el correo se manda con Gmail, de Google. La página también carga letras de Google Fonts y, si usas la cuenta, un programa de jsDelivr; los dos reciben tu dirección IP.</p><p><b>Visitas.</b> Contamos cuánta gente entra con GoatCounter, sin cookies y sin saber quién eres. Se apunta la página, desde qué web llegas, el país o la región, el navegador y el tamaño de la pantalla; para eso GoatCounter recibe tu dirección IP. No se une a tu cuenta.</p><p><b>Cuánto tiempo.</b> Hasta que borres la cuenta. Puedes hacerlo tú en «Mi cuenta».</p><p><b>Tus derechos.</b> Puedes pedir ver, corregir, llevarte o borrar tus datos escribiendo a {c}. También puedes reclamar ante la Agencia Española de Protección de Datos.</p>",
      crear: "Añadir un PEZ", c_editar: "Editar tu ficha", c_p: "¿Tienes uno que no está aquí? Crea su ficha.", c_n: "Personaje", c_s: "Serie", c_s_p: "Elige una serie", c_s_n: "+ Crear una serie nueva", c_s_mias: "Tus series", c_s_cat: "Series del catálogo", c_sn: "Nombre de la serie nueva", c_falta_sn: "Escribe el nombre de la serie nueva.", c_y: "Año (si lo sabes)", c_foto: "Elegir foto", c_otra: "Cambiar foto", c_quita: "Quitar foto", c_marca: "¿Lo tienes?", c_nada: "Solo la ficha",
      c_guarda: "Guardar la ficha", c_cancela: "Cancelar", c_borra: "Borrar ficha", c_nota: "Se guarda en este navegador. Nadie más la ve.", c_falta_n: "Escribe el nombre del personaje.", c_falta_s: "Elige una serie o crea una nueva.", c_mal_y: "El año tiene que ser como 1998.", c_malafoto: "Esa foto no se puede abrir. Prueba con un JPG o un PNG.", c_lleno: "No queda sitio en el navegador. Borra alguna ficha o quita la foto.",
      c_hecha: "Ficha de {n} guardada", c_cambiada: "Ficha guardada", c_borrada: "{n} borrado", editar: "Editar", editar_a: "Editar tu ficha: {n}", sinano: "Año sin confirmar",
      titulo: "¿Cuántos PEZ tienes?",
      pais_us: "Se vende en Estados Unidos", pais_eu: "Se vende en Europa", n_ini: "Inicio", n_est: "Catálogo", n_lista: "Estantería", n_nuevo: "Novedades", n_hist: "Historia", nav: "Secciones", idioma: "Idioma",
      h1: "¿Cuántos <em>PEZ</em> tienes?",
      lead: "{n} dispensadores. Marca los que tienes, apunta los que buscas y lleva la cuenta.",
      ir: "Ver el catálogo", verlista: "Ver mi estantería",
      est_h: "Catálogo", est_p: "Pulsa una serie para ver todos sus dispensadores y marcar los tuyos.",
      buscar: "Buscar serie o personaje…", buscar_l: "Buscar serie o personaje",
      serie1: "{n} serie", serieN: "{n} series", disp1: "{n} dispensador", dispN: "{n} dispensadores",
      sinserie: "Ninguna serie ni personaje se llama así.", deN: "{a} de {b}", encontrados: "Dispensadores que coinciden",
      tengo: "Lo tengo", busco: "Lo busco", tengo_a: "Lo tengo: {n}", busco_a: "Lo busco: {n}",
      f_todos: "Todos", f_tengo: "Los tengo", f_busco: "Los busco", f_nada: "Sin marcar",
      todos_t: "Tengo toda la serie", todos_b: "Busco el resto", cerrar: "Volver al catálogo", filtro_v: "No hay ninguno así en esta serie.",
      sig: "Serie siguiente", ant: "Serie anterior", deshacer: "Deshacer",
      hecho_t: "{n} marcados como tuyos", hecho_b: "{n} apuntados en tu estantería",
      lis_h: "Mi estantería", lis_p: "Todo lo que vas marcando se junta aquí. Se guarda en este navegador, sin registrarte.",
      t_busco: "Los que busco", t_tengo: "Los que tengo", todas: "Todas las series", serie: "Serie",
      copiar: "Copiar la lista", copiada: "Lista copiada", nocopia: "No se ha podido copiar",
      guardar: "Guardar una copia", cargar: "Cargar una copia", cargada: "Copia cargada", malacopia: "Ese archivo no es una copia de esta página", nocabe: "El navegador no deja guardar los cambios",
      vacio_busco_s: "No buscas ninguno de esta serie.", vacio_tengo_s: "No tienes ninguno de esta serie.", vacio_busco: "Todavía no buscas ninguno. Abre una serie y pulsa «Lo busco».", vacio_tengo: "Todavía no has marcado ninguno. Abre una serie y pulsa «Lo tengo».",
      mas: "Ver más ({n})", cab_busco: "PEZ que busco:", cab_tengo: "PEZ que tengo:",
      nov_h: "Novedades de {y}", anios: "Elige el año", nov_p2026: "Los {n} PEZ que han salido este año en Europa y en Estados Unidos. Son las mismas fichas del catálogo: lo que marques aquí queda marcado allí.", nov_p2025: "Los {n} dispensadores que PEZ sacó ese año, según PEZ Pals. También puedes marcarlos; se cuentan aparte del catálogo.",
      nov_mas: "Ver los {n}", nov_c: "Tienes {a} de {b}",
      his_h: "Casi cien años de caramelos", his_p: "PEZ cumple un siglo en 2027.",
      h1927: "Eduard Haas III crea en Viena un caramelo de menta. El nombre sale de la palabra alemana <i>PfeffErminZ</i>: menta.",
      h1949: "El primer dispensador se presenta en la Feria de Viena. Parecía un mechero y no tenía cabeza: se vendía como alternativa al tabaco.",
      h1952: "PEZ llega a Estados Unidos.",
      h1957: "Según PEZ, la bruja de Halloween es la primera cabeza clásica. Popeye, en 1958, es el primer personaje con licencia.",
      h1987: "Los dispensadores americanos estrenan pies para tenerse de pie. En Europa ya los tenían desde 1984.",
      h2011: "Abre el centro de visitantes de PEZ en Orange, Connecticut.", h2027: "Cien años.",
      doce: "En cada dispensador caben <b>12 caramelos</b>, los mismos que en el primero.",
      pie1: "Página de aficionados, sin relación con PEZ. Los personajes y las fotos son de sus dueños.",
      pie2: 'Años y PEZ clásicos: <a href="https://us.pez.com/">PEZ</a>. Novedades: PEZ Pals, <a href="https://pezpals.com/2026-2/">2026</a> y <a href="https://pezpals.com/2025-2/">2025</a>. Historia: <a href="https://us.pez.com/pages/history">PEZ</a> y <a href="https://en.wikipedia.org/wiki/Pez">Wikipedia</a>.',
      mia: "Tu colección está cargada", nuevo25: "Novedades 2025"
    },
    en: {
      lis_p_sin: "Everything you mark ends up here. It is saved in this browser; with an account you can see it on any device.", lis_p_con: "Everything you mark ends up here and is saved in your account.", c_nota_con: "It is saved in your account. Other people cannot see it.",
      cmp_b: "Share my shelf", a_h_compartir: "Share your shelf", a_p_compartir: "Anyone with the link will see your username, your avatar, the PEZ you own, the ones you want and your numbers. They will not see your email or the cards you made, and they cannot change anything.", a_va_compartir: "", cmp_crea: "Create the link", cmp_l: "Your link", cmp_copia: "Copy link", cmp_manda: "Send", cmp_ver: "See how it looks", cmp_quita: "Stop sharing", cmp_vuelve: "Back to my account", cmp_hecho: "Link created. It always shows your shelf up to date.", cmp_copiado: "Link copied.", cmp_nocopia: "Could not copy it. Copy it yourself from the box.", cmp_quitado: "No longer shared: the link has stopped working.", cmp_entra: "Log in to share your shelf.", cmp_sin: "You need an account to share your shelf.", cmp_de: "{n}'s shelf", cmp_de0: "Shared shelf", cmp_por: "{p}%", cmp_col: "of their collection", cmp_tiene: "Owns", cmp_busca: "Wants", cmp_abre: "Opening the shelf…", cmp_roto: "This link no longer works", cmp_red: "Could not open it. Try again.", cmp_vacio: "Nothing here.", i_h: "Don't lose your shelf", i_p: "What you mark is saved only on this device. Sign up for free to keep your shelf and see it from anywhere.", i_crea: "Create account", i_no: "Not now", a_entrar: "Log in", a_mia: "My account", a_caducada: "You have been logged out, for example because you changed your password. Log in again: your shelf is still here.", a_a_avatar: "Change avatar", a_h_avatar: "Pick your avatar", a_p_avatar: "The PEZ you own come first. Search for any other by name or series.",
      p_busca: "Search for a PEZ", p_nada: "No PEZ goes by that name.", p_n: "{n}", p_tengo: "owned", p_busco: "wanted", p_llena: "full series", p_llenas: "full series", p_pct_b: "You own <b>{p}%</b> of your collection: {a} of {n}, counting the ones you want", p_pct: "You own {p}% of the {n} PEZ in the catalogue", p_vacio: "Mark your first PEZ with “Got it” and your numbers will show up here.",
      p_casi: "Almost there", p_falta1: "1 to go · {a} of {b}", p_faltan: "{n} to go · {a} of {b}", p_dec: "Your PEZ by decade", p_anos: "{D}s", p_viejo: "The oldest: {p}, from {y}", p_fav: "Your biggest series: {p}, with {n}",
      a_usuario: "Username", a_mail: "Email", a_clave: "Password", a_cierra: "Close", a_salir: "Log out",
      a_h_entrar: "Log in", a_p_entrar: "Anything you have already marked in this browser is added to your account.", a_va_entrar: "Log in",
      a_h_crear: "Create your account", a_p_crear: "Save your collection and see it on any device. What you have already marked stays.", a_va_crear: "Create account",
      a_h_olvido: "Reset your password", a_p_olvido: "Type your email and we will send you a link to set a new one.", a_va_olvido: "Send the link",
      a_a_nombre: "Change name", a_h_nombre: "Change your name", a_p_nombre: "This is the name shown in your account. You still log in with your email.", a_va_nombre: "Save name", a_renombrada: "Name changed.", a_h_nueva: "New password", a_p_nueva: "At least 8 characters.", a_va_nueva: "Save password",
      a_h_dentro: "Your account", a_p_dentro: "You are logged in as {m}.", a_h_borrar: "Delete your account?", a_p_borrar: "Your username, your email, your shelf and your cards are deleted from the account. This cannot be undone. Your marks stay only in this browser.", a_borra: "Yes, delete my account",
      a_a_crear: "Create an account", a_a_olvido: "I forgot my password", a_a_entrar: "I already have an account", a_a_nueva: "Change password", a_a_borrar: "Delete my account", a_ok: "I am 14 or older and I have read the privacy notice.",
      a_guardando: "Saving…", a_guardado: "Your shelf is saved in your account.", a_sinred: "Your account cannot be reached right now. Your changes are still in this browser and will be sent later.", a_llena: "Your account is full. Delete one of your cards or remove its photo.",
      a_dentro: "Logged in. Your shelf is saved in your account", a_creada: "Account created. Your shelf is saved in it", a_fuera: "Logged out", a_cambiada: "Password changed", a_borrada: "Account deleted", a_mira: "Check your email: we sent you a link to confirm the account.", a_sincorreo: "Write to us at {c} from the email of your account and we will help you get back in.", a_mira2: "If that email has an account, a link to change the password is on its way.",
      a_e_usuario: "The username needs 2 to 30 characters.", a_e_mail: "That email does not look right.", a_e_falta: "Type your password.", a_e_corta: "The password needs at least 8 characters.", a_e_ok: "Tick the box to create the account.", a_e_mala: "The email or the password is not right.", a_e_existe: "That email already has an account. Log in with it.", a_e_misma: "That is already your password. Type a different one.", a_e_confirma: "The account is not confirmed yet. Check your email.", a_e_espera: "Too many tries in a row. Try again in a while.", a_e_red: "The accounts cannot be reached. Try again.", a_e_otro: "Something went wrong. Try again.", a_e_salir: "Some changes are not saved in your account yet. Check your connection and log out again.",
      priv_l: "Privacy notice", priv: "<p><b>What is stored.</b> If you create an account: your username, your email, your encrypted password, the PEZ you mark and the cards you make, with their photos. If you do not, everything stays in your browser.</p><p><b>What for.</b> Only so you can log in and see your collection on any device. It is not sold or used for advertising.</p><p><b>Who sees it.</b> Other people cannot see your shelf unless you create a link to share it. That link shows your username, your avatar, the PEZ you own, the ones you want and your numbers; never your email or the cards you make. You can remove it at any time in “My account”. Whoever runs this page can access the data to maintain it.</p><p><b>Where.</b> In Supabase, the service that keeps the accounts. If you ask to change your password, the email is sent with Gmail, by Google. The page also loads fonts from Google Fonts and, if you use an account, a program from jsDelivr; both receive your IP address.</p><p><b>Visits.</b> We count how many people come with GoatCounter, without cookies and without knowing who you are. It notes the page, the site you came from, the country or region, the browser and the screen size; for that GoatCounter receives your IP address. It is not linked to your account.</p><p><b>How long.</b> Until you delete the account. You can do it yourself in “My account”.</p><p><b>Your rights.</b> You can ask to see, correct, take away or delete your data by writing to {c}. You can also complain to the Spanish Data Protection Agency.</p>",
      crear: "Add a PEZ", c_editar: "Edit your card", c_p: "Have one that is not here? Make a card for it.", c_n: "Character", c_s: "Series", c_s_p: "Pick a series", c_s_n: "+ Create a new series", c_s_mias: "Your series", c_s_cat: "Series in the catalogue", c_sn: "Name of the new series", c_falta_sn: "Type the name of the new series.", c_y: "Year (if you know it)", c_foto: "Choose a photo", c_otra: "Change photo", c_quita: "Remove photo", c_marca: "Do you have it?", c_nada: "Just the card",
      c_guarda: "Save the card", c_cancela: "Cancel", c_borra: "Delete card", c_nota: "It is saved in this browser. Nobody else sees it.", c_falta_n: "Type the character's name.", c_falta_s: "Pick a series or create a new one.", c_mal_y: "The year should look like 1998.", c_malafoto: "That photo will not open. Try a JPG or a PNG.", c_lleno: "The browser is out of space. Delete a card or remove its photo.",
      c_hecha: "Card for {n} saved", c_cambiada: "Card saved", c_borrada: "{n} deleted", editar: "Edit", editar_a: "Edit your card: {n}", sinano: "Year not confirmed",
      titulo: "How many PEZ do you have?",
      pais_us: "Sold in the United States", pais_eu: "Sold in Europe", n_ini: "Home", n_est: "Catalogue", n_lista: "Shelf", n_nuevo: "New", n_hist: "History", nav: "Sections", idioma: "Language",
      h1: "<span>How many <em>PEZ</em> do you have?</span>",
      lead: "{n} dispensers. Mark the ones you own, note the ones you want and keep count.",
      ir: "See the catalogue", verlista: "See my shelf",
      est_h: "Catalogue", est_p: "Pick a series to see all its dispensers and mark yours.",
      buscar: "Search series or character…", buscar_l: "Search series or character",
      serie1: "{n} series", serieN: "{n} series", disp1: "{n} dispenser", dispN: "{n} dispensers",
      sinserie: "No series or character has that name.", deN: "{a} of {b}", encontrados: "Matching dispensers",
      tengo: "Got it", busco: "Want it", tengo_a: "Got it: {n}", busco_a: "Want it: {n}",
      f_todos: "All", f_tengo: "Got", f_busco: "Want", f_nada: "Unmarked",
      todos_t: "I have the whole series", todos_b: "I want the rest", cerrar: "Back to the catalogue", filtro_v: "None like that in this series.",
      sig: "Next series", ant: "Previous series", deshacer: "Undo",
      hecho_t: "{n} marked as yours", hecho_b: "{n} added to your shelf",
      lis_h: "My shelf", lis_p: "Everything you mark ends up here. It is saved in this browser, no sign-up needed.",
      t_busco: "The ones I want", t_tengo: "The ones I have", todas: "All series", serie: "Series",
      copiar: "Copy the list", copiada: "List copied", nocopia: "Could not copy the list",
      guardar: "Save a copy", cargar: "Load a copy", cargada: "Copy loaded", malacopia: "That file is not a copy from this page", nocabe: "The browser will not save your changes",
      vacio_busco_s: "You are not looking for any from this series.", vacio_tengo_s: "You do not have any from this series.", vacio_busco: "You are not looking for any yet. Open a series and press “Want it”.", vacio_tengo: "You have not marked any yet. Open a series and press “Got it”.",
      mas: "Show more ({n})", cab_busco: "PEZ I want:", cab_tengo: "PEZ I have:",
      nov_h: "New in {y}", anios: "Choose the year", nov_p2026: "The {n} PEZ released this year in Europe and the United States. They are the same cards as in the catalogue: whatever you mark here is marked there too.", nov_p2025: "The {n} dispensers PEZ released that year, according to PEZ Pals. You can mark these too; they are counted separately from the catalogue.",
      nov_mas: "Show all {n}", nov_c: "You have {a} of {b}",
      his_h: "Almost a hundred years of candy", his_p: "PEZ turns one hundred in 2027.",
      h1927: "Eduard Haas III creates a peppermint candy in Vienna. The name comes from the German word <i>PfeffErminZ</i>: peppermint.",
      h1949: "The first dispenser is shown at the Vienna Fair. It looked like a lighter and had no head: it was sold as an alternative to smoking.",
      h1952: "PEZ arrives in the United States.",
      h1957: "According to PEZ, the Halloween witch is the first classic head. Popeye, in 1958, is the first licensed character.",
      h1987: "American dispensers get feet so they can stand up. European ones had them since 1984.",
      h2011: "The PEZ Visitor Center opens in Orange, Connecticut.", h2027: "One hundred years.",
      doce: "Each dispenser holds <b>12 candies</b>, the same as the first one.",
      pie1: "A fan page, not connected with PEZ. Characters and photos belong to their owners.",
      pie2: 'Years and classic PEZ: <a href="https://us.pez.com/">PEZ</a>. New releases: PEZ Pals, <a href="https://pezpals.com/2026-2/">2026</a> and <a href="https://pezpals.com/2025-2/">2025</a>. History: <a href="https://us.pez.com/pages/history">PEZ</a> and <a href="https://en.wikipedia.org/wiki/Pez">Wikipedia</a>.',
      mia: "Your collection is loaded", nuevo25: "New in 2025"
    }
  };
  var categorias = {
    es: { todas: "Todas", disney: "Disney y Pixar", tele: "Dibujos y tele", cine: "Cine y series", heroes: "Superhéroes", juego: "Juegos y juguetes", fiesta: "Fiestas", pez: "Solo de PEZ", mios: "Mis series" },
    en: { todas: "All", disney: "Disney and Pixar", tele: "Cartoons and TV", cine: "Movies and shows", heroes: "Superheroes", juego: "Games and toys", fiesta: "Holidays", pez: "PEZ originals", mios: "My series" }
  };
  var tabla = function (t) { var o = {}; t.trim().split("\n").forEach(function (l) { l.split(";").forEach(function (x) { var a = x.split("="); if (a[1]) o[a[0].trim()] = a[1].trim(); }); }); return o; };

  var series = tabla(`
Bob Esponja=SpongeBob;Los Simpson=The Simpsons;Las Tortugas Ninja=Ninja Turtles;Madagascar y los Pingüinos=Madagascar and the Penguins;Mascotas=The Secret Life of Pets
Aviones=Planes;Los Pitufos=The Smurfs;Monstruos, S.A.=Monsters, Inc.;Buscando a Nemo y Dory=Finding Nemo and Dory;Minions / Gru, mi villano favorito=Minions / Despicable Me
La Patrulla Canina=PAW Patrol;Phineas y Ferb=Phineas and Ferb;Tom y Jerry=Tom and Jerry;Princesas Disney=Disney Princesses;Jake y los Piratas de Nunca Jamás=Jake and the Never Land Pirates
Manny Manitas=Handy Manny;Hadas de Disney=Disney Fairies;Piratas del Caribe=Pirates of the Caribbean;Los Increíbles=The Incredibles;Thomas y sus amigos=Thomas and Friends
El Rey León=The Lion King;El Libro de la Selva=The Jungle Book;101 Dálmatas=101 Dalmatians;Los Aristogatos=The Aristocats;Shimmer y Shine=Shimmer and Shine;Pet Shop=Littlest Pet Shop
Cómo entrenar a tu Dragón=How to Train Your Dragon;El Grinch=The Grinch;Sam el Bombero=Fireman Sam;44 Gatos=44 Cats;Masha y el Oso=Masha and the Bear;Canta=Sing
Feliz Navidad=Merry Christmas;Feliz Halloween=Happy Halloween;Feliz Pascua=Happy Easter;Feliz San Valentín=Happy Valentine's Day;Bob el Constructor=Bob the Builder
Los Robinsons=Meet the Robinsons;Pantera Rosa=Pink Panther;Barrio Sésamo=Sesame Street;Los Muppets=The Muppets;Animales Locos=Crazy Animals;Patoaventuras=DuckTales;Pinocho=Pinocchio
Princesa Sofía=Sofia the First;Vecinos Invasores=Over the Hedge;Gente Famosa=Famous People;Los Picapiedra=The Flintstones;La Brújula Dorada=The Golden Compass
El Señor de los Anillos=The Lord of the Rings;El Mago de Oz=The Wizard of Oz;Edición Limitada=Limited Edition;La Casa de Papel=Money Heist;Juego de Tronos=Game of Thrones
Comida=Food;Día de la Madre=Mother's Day;Día del Padre=Father's Day;Día de San Patricio=St. Patrick's Day;Osos Amorosos=Care Bears;Lilo y Stitch=Lilo & Stitch;Vaiana=Moana
Pesadilla antes de Navidad=The Nightmare Before Christmas;Astérix=Asterix;Miraculous=Miraculous`);

  /* "Serie/Nombre" manda sobre "Nombre" */
  var nombres = tabla(`
Bob Esponja=SpongeBob;Bob Esponja sin Pantalones=SpongeBob in Underpants;Bob Esponja con gafas=SpongeBob with Glasses;Patricio=Patrick;Calamardo=Squidward;Pikachu Navideño=Holiday Pikachu
Asno=Donkey;Gato con botas=Puss in Boots;Capitán América=Captain America;Capitana Marvel=Captain Marvel;Lobezno=Wolverine;Hulk Rojo=Red Hulk
El Mandaloriano=The Mandalorian;Princesa Leia=Princess Leia;Soldado de la Muerte=Death Trooper;Estrella de la Muerte=Death Star;Guardia Pretoriana=Praetorian Guard;Verdugo Stormtrooper=Executioner Stormtrooper;Stormtrooper Primera Orden=First Order Stormtrooper
Rafael=Rafael;Princesa Peach=Princess Peach;Rayo McQueen=Lightning McQueen;Rayo McQueen Azul=Blue Lightning McQueen;Mars Rover=Mars Rover
Abeja=Bee;Abeja Feliz=Happy Bee;Abeja Rosa=Pink Bee;Adular=Fawn;Aguacate=Avocado;Albóndiga=Meatball;Amor=Love;Amor (Letras)=Love (Lettering);Apple Blossom=Apple Blossom
Árbol de Navidad=Christmas Tree;Arco de Hello Kitty Llama=Hello Kitty Llama Bow;Diadema de Hello Kitty Llama=Hello Kitty Llama Headband;Astronauta Oro=Gold Astronaut;Astronauta Plata=Silver Astronaut
Balón Bugs Bunny=Bugs Bunny Ball;Balón Piolín=Tweety Ball;Balón Taz=Taz Ball;Barbie Morada=Purple Barbie;Barbie Morena=Brunette Barbie;Barbie Negra=Black Barbie;Barbie Rubia=Blonde Barbie
Bati-Chica=Batgirl;Bella=Belle;Besos=Kisses;Blancanieves=Snow White;Blas=Bert;Epi=Ernie;Bola=Ball;Bola de Nieve=Snowball;Bombero=Firefighter;Bruja=Witch;Bruja Buena=Good Witch;Bruja Malvada=Wicked Witch;Bruto=Brutus
Buhita=Owlette;Gatuno=Catboy;Caballero=Knight;Cabo=Private;Caca=Poop;Caca Arcoiris=Rainbow Poop;Caca de Purpurina=Glitter Poop;Caca Marrón=Brown Poop;Calabaza=Pumpkin;Calavera=Skull;Camello=Camel
Campanilla=Tinker Bell;Canela=Isabelle;Capitán Garfio=Captain Hook;Caramelo=Candy;Cenicienta=Cinderella;Ceniza=Ash;Cerda Petunia=Petunia Pig;Chica Linda=Cute Girl;Cohete Espacial=Space Rocket;Coneja=Girl Bunny;Conejo=Bunny;Winnie the Pooh/Conejo=Rabbit
Contento=Happy;Feliz=Happy;Corazón=Heart;Cordero=Lamb;Correcaminos=Road Runner;Cráneo=Skull;Dálmata=Dalmatian;Diabólico=Devilish;Duende=Elf;Día de San Patricio/Duende=Leprechaun
2 Cara=Two-Face;El Abominable Muñeco de Nieve=The Abominable Snowman;El Grinch=The Grinch;El Subterráneo=The Underminer;Elefante=Elephant;Elvis de los 50=Fifties Elvis;Elvis de los 60=Sixties Elvis;Elvis de los 70=Seventies Elvis
Esclabón Perdido=The Missing Link;Espantapájaros=Scarecrow;Estrella=Star;Fantasma=Ghost;Fantasma Transparente=Clear Ghost;Fresa=Strawberry;Fred el Reno=Fred the Reindeer;Galleta de Jengibre=Gingerbread Man;Gallo Claudio=Foghorn Leghorn
Gato=Cat;Gato Negro=Black Cat;Genio=Genie;George Pirata=Pirate George;Gilito McPato=Scrooge McDuck;Ungenio Tarconi=Launchpad McQuack;Jorgito=Huey;Juanito=Dewey;Gracioso=Funny;Gruñón=Grumpy;Hamburguesa=Hamburger;Helado=Ice Cream;Hipo=Hiccup;Sin Dientes=Toothless
Hello Kitty Amor=Hello Kitty Love;Hello Kitty Arcoiris=Hello Kitty Rainbow;Hello Kitty Calavera=Hello Kitty Skull;Hello Kitty Classic purple=Hello Kitty Classic Purple;Hello Kitty Concha=Hello Kitty Shell;Hello Kitty Corazón=Hello Kitty Heart;Hello Kitty Corazones=Hello Kitty Hearts;Hello Kitty Cristal=Crystal Hello Kitty;Hello Kitty Cristal Hawaii=Crystal Hawaii Hello Kitty;Hello Kitty Cristal Sentada=Crystal Sitting Hello Kitty;Hello Kitty cuerpo entero=Full Body Hello Kitty;Hello Kitty Estrellas=Hello Kitty Stars;Hello Kitty Guiñando=Winking Hello Kitty;Hello Kitty Llama Violeta=Violet Hello Kitty Llama;Hello Kitty me encantan los Unicornios=Hello Kitty I Love Unicorns;Hello Kitty Morado=Purple Hello Kitty;Hello Kitty Parpadeando=Blinking Hello Kitty;Hello Kitty Patas=Hello Kitty Paws;Hello Kitty Perro=Hello Kitty Dog;Hello Kitty Puntos=Hello Kitty Dots;Hello Kitty Rosa=Pink Hello Kitty;Hello Kitty Sentada=Sitting Hello Kitty;Hello Kitty Sirena Azul=Blue Mermaid Hello Kitty;Hello Kitty Sirena Rosa=Pink Mermaid Hello Kitty;Hello Kitty Unicornio=Hello Kitty Unicorn
Jasmín=Jasmine;Aladdín=Aladdin;Locutus de Borg=Locutus of Borg;Hombre de Hojalata=Tin Man;Hombre Lagarto=Lizard Man;Huevo=Egg;Huevo de Bebé=Baby Egg;Idefijo=Dogmatix;Inés=Agnes;Jajaja=Haha;Jirafa=Giraffe;Jon Nieve=Jon Snow;Kuririn=Krillin;La Gallina Caponata=Big Bird;Lengua=Tongue;León Cobarde=Cowardly Lion;Linterna Verde=Green Lantern;Listo=Smart;Loco=Crazy
Maestro Shifu=Master Shifu;Tigresa=Tigress;Mono=Monkey;Mono dorado=Golden Monkey;Mago de Oz=The Wizard of Oz;Maní=Peanut;Marciano=Martian;Máscara de Dalí=Dalí Mask;Mate=Mater;Mérida=Merida;Momia=Mummy;Monstruo de las Galletas=Cookie Monster;Muñeco de Nieve=Snowman;Murciélago=Bat;Novio=Groom
Ojo de Sauron=Eye of Sauron;Oso=Bear;Oso de San Valentín=Valentine Bear;Oso Polar=Polar Bear;Palomitas=Popcorn;Pantera Rosa=Pink Panther;Papa Pitufo=Papa Smurf;Pitufina=Smurfette;Pitufo Clásico=Classic Smurf;Pitufo Inteligente=Brainy Smurf;Pastel de calabaza=Pumpkin Pie;Pato=Duck;Pato Lucas=Daffy Duck;Peggy=Miss Piggy;Rana Gustavo=Kermit the Frog;Pepito Grillo=Jiminy Cricket;Perla=Jewel;Perro=Dog;Peppa Pig Princesa=Princess Peppa Pig
Pez=Fish;Pez fuera del Agua=Fish Out of Water;Pez Luna=Sunfish;Pingüino=Penguin;Pinocho=Pinocchio;Piolín=Tweety;Policía=Police Officer;Pollo=Chick;Princesa=Princess;Pulgar hacia arriba=Thumbs Up;Pulpo=Octopus;Pumba=Pumbaa;Timón=Timon;Rana=Frog;Ratón Merlín=Merlin Mouse;Relajado=Relaxed;Reno=Reindeer;Rey de la Noche=Night King;Rey Goblin=Goblin King;Rey Louie=King Louie;Rito=Roo;Rosa=Rosa
Sam Bigotes=Yosemite Sam;Santa=Santa;Señor Feo=Mr. Ugly;Señora Claus=Mrs. Claus;Señorita Sol=Little Miss Sunshine;Silvestre=Sylvester;Sirenita=Ariel;Sonriente=Smiling;Sorprendido=Surprised;Sr. Bumb=Mr. Bump;Sr. Feliz=Mr. Happy;Sr. Fuerte=Mr. Strong;Sr. Grosero=Mr. Rude;Suéter Navideño=Ugly Christmas Sweater;Tambor=Thumper;Tiburón=Shark;Tontín=Dopey;Sabio=Doc;Tímido=Bashful;Dormilón=Sleepy;Mocoso=Sneezy;Princesas Disney/Gruñón=Grumpy;Totó=Toto;Vampiro=Vampire;Verne=Verne;Vilma=Velma;Los Picapiedra/Vilma=Wilma;Violeta=Violet
Hadas de Disney/Rosa=Rosetta;Dino Momma=Dino Momma;Coche de Mr. Bean=Mr. Bean's Car;Ángel=Angel;Rainbow=Rainbow;Dino azul=Blue Dino;Vaca azul=Blue Cow;Obelix=Obelix;Diego=Diego;Catwoman=Catwoman`);

  var sufijos = tabla(`
Sin Base=No Feet;Cristal=Crystal;Letras=Lettering;Dorado=Gold;Burbujas=Bubbles;Nombre en el Tallo=Name on Stem;Tallo Negro=Black Stem;En su cápsula=In His Pod;90 Aniversario=90th Anniversary;Promo cine=Cinema Promo`);

  window.PEZ_IDIOMAS = {
    ui: ui, categorias: categorias,
    serie: function (n, l) { return l === "en" ? (series[n] || n) : n; },
    nombre: function (n, s, l) {
      if (l !== "en") return n.replace(/(\d+)th Aniversario/, "$1.º aniversario");
      if (nombres[n]) return nombres[s + "/" + n] || nombres[n];
      var suf = [], b = n.replace(/\s*\(([^)]*)\)/g, function (_, x) { suf.push(sufijos[x] || x); return ""; });
      var an = b.match(/^(.*) (\d+th) Aniversario$/); if (an) { b = an[1]; suf.unshift(an[2] + " Anniversary"); }
      b = nombres[s + "/" + b] || nombres[b] || b;
      return b + suf.map(function (x) { return " (" + x + ")"; }).join("");
    }
  };
})();
