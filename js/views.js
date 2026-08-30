(function () {
  window.UrWater = window.UrWater || {};
  const A = window.UrWater;

  const $app = () => document.getElementById("app");

  A.irAReportar = function () {
    if (A.estado.auth) {
      A.estado.abrirReporte = true;
      A.hab("#/mapa");
    } else {
      A.estado.tareaPendiente = "reporte";
      A.hab("#/login");
    }
  };

  function terminosHTML() {
    const secciones = [
      ["1. Información General",
        "UrWater (en adelante, la \"Plataforma\") es un sistema de gestión, monitoreo e inteligencia de datos hídricos operado en beneficio de los habitantes de Sucre, Estado Plurinacional de Bolivia. El presente documento regula el acceso a la Plataforma en sus modalidades ciudadana (gratuita) e institucional (B2G), así como los derechos y obligaciones de sus usuarios."],
      ["2. Aviso sobre el Estado del Servicio",
        "Este producto se presenta en calidad de Prototipo Funcional (MVP) con fines de demostración. Parte de la información mostrada es simulada, los reportes no constituyen solicitudes formales ante ELAPAS o la Alcaldía de Sucre, y la Plataforma no garantiza tiempos específicos de atención. Al aceptar, el usuario reconoce haber sido informado de esta naturaleza preliminar."],
      ["3. Identificación de las Partes y Capacidad",
        "Podrán utilizar la Plataforma personas naturales mayores de edad, menores con autorización de sus representantes, y personas jurídicas con personería vigente. Al registrarse, el usuario declara bajo juramento que los datos proporcionados son exactos, veraces y de su legítima titularidad."],
      ["4. Recopilación y Tratamiento de Datos",
        "La Plataforma recopila datos de registro (nombre de usuario, número de celular), datos de geolocalización, datos de las incidencias reportadas (categoría, severidad, descripción, evidencia multimedia) y datos de uso. El usuario otorga su consentimiento expreso, libre, previo, informado e inequívoco para el tratamiento automatizado de dichos datos conforme a la normativa boliviana aplicable."],
      ["5. Consentimiento para el Uso y Comercialización B2G de Datos",
        "De manera específica y bajo su responsabilidad, el usuario CONSINTIÓ de forma total e irrevocable a: (a) que los datos de sus reportes sean recopilados, almacenados, procesados, agregados y analizados; (b) a su utilización, incluidos los georreferenciados, por parte de entidades públicas y aliados estratégicos, entre ellos ELAPAS y el Gobierno Autónomo Municipal de Sucre; y (c) a la comercialización o transferencia de datos agregados o anonimizados a terceros con fines B2G, de inteligencia urbana, investigación o mejora del servicio de agua y saneamiento.",
        "La Plataforma se reserva el derecho de explotar comercialmente los datos anonimizados sin contraprestación al usuario. Los datos personales directos (nombre y celular) solo serán revelados a autoridades pertinentes en el marco de un caso concreto o de una obligación legal."],
      ["6. Licencia sobre el Contenido Generado por el Usuario",
        "El usuario concede a la Plataforma una licencia mundial, no exclusiva, perpetua, irrevocable, gratuita, sublicenciable y transferible sobre todo el contenido que genere o cargue, incluidas textos, imágenes y ubicaciones, para reproducirlo, modificarlo, publicarlo y explotarlo. El contenido reportado pasa a estar disponible, cuando corresponda, para cuadrillas de mantenimiento y entidades institucionales suscriptoras."],
      ["7. Obligaciones, Prohibiciones y Buen Uso",
        "El usuario se obliga a usar la Plataforma de buena fe y con fines lícitos. Queda prohibido: reportar información falsa o maliciosa; cargar contenido difamatorio, discriminatorio, violento o que involucre datos de terceros sin autorización; vulnerar la seguridad de los sistemas; usar la Plataforma con fines de lucro no autorizados; y reproducir sus marcas o diseños sin consentimiento.",
        "El incumplimiento habilita a la Plataforma a suspender o cancelar la cuenta de inmediato, sin perjuicio de las acciones legales que correspondan."],
      ["8. Limitación de Responsabilidad de la Plataforma",
        "La Plataforma se presta tal cual y según disponibilidad. No garantiza la continuidad, disponibilidad o veracidad de los datos, ni asume responsabilidad por la actuación u omisión de ELAPAS, la Alcaldía o las cuadrillas frente a un reporte; por daños derivados de cortes o interrupciones del servicio; ni por la pérdida de datos por causas ajenas a su control.",
        "En ningún caso, para esta fase de prototipo, la responsabilidad acumulada de la Plataforma excederá el valor de la suscripción efectivamente pagada por el usuario, si la hubiera."],
      ["9. Propiedad Intelectual",
        "La Plataforma, su código, diseño, marcas, logotipos, contenidos editoriales y bases de datos son titularidad de sus creadores y operadores, protegidos por la normativa de propiedad intelectual boliviana y los tratados internacionales suscritos por Bolivia. Nada en estos términos transfiere al usuario derechos de propiedad intelectual sobre la Plataforma."],
      ["10. Vigencia, Modificaciones y Aceptación Tácita",
        "Estos Términos rigen desde su aceptación y se mantienen vigentes mientras el usuario conserve su cuenta. La Plataforma podrá modificarlos en cualquier momento; las modificaciones entrarán en vigor al ser publicadas dentro de la Plataforma, y el uso continuado constituye aceptación tácita de las mismas."],
      ["11. Suscripciones Institucionales (B2G)",
        "Los servicios institucionales, incluido el Dashboard Administrativo y la exportación de datos para cuadrillas, se otorgan bajo planes de suscripción específicos. Su uso está reservado al personal autorizado, quienes se comprometen a mantener la confidencialidad de los datos y a no ceder sus credenciales de acceso."],
      ["12. Jurisdicción y Ley Aplicable",
        "Estos Términos y Condiciones se rigen por las leyes del Estado Plurinacional de Bolivia. Para cualquier controversia, las partes se someten a la jurisdicción de los tribunales de la ciudad de Sucre, con renuncia expresa a cualquier otro fuero."],
      ["13. Contacto y Protección de Datos",
        "Para consultas sobre estos términos o el tratamiento de sus datos, contacte los canales oficiales de la Plataforma o de ELAPAS Sucre. El usuario podrá ejercer sus derechos de acceso, rectificación, cancelación y oposición conforme a la normativa vigente."]
    ];

    let html = '<div class="terminos-caja">';
    html += '<div class="nota-legal"><b>DOCUMENTO DE SIMULACIÓN (MOCKUP)</b> — Redactado con fines demostrativos. No constituye asesoría legal; para producción debe validarse con un abogado.</div>';
    secciones.forEach(function (s) {
      html += "<h4>" + s[0] + "</h4>";
      s.slice(1).forEach(function (p) { html += "<p>" + p + "</p>"; });
    });
    html += "</div>";
    return html;
  }

  A.abrirTerminos = function () {
    A.abrirModal({ titulo: "Términos y Condiciones", cuerpo: terminosHTML() });
  };

  /* ============================================================
     PANTALLA 1 · LANDING
     ============================================================ */
  function landing() {
    $app().innerHTML =
      '<section class="hero">' +
      '<div class="hero-divas"></div>' +
      '<div class="hero-contenido">' +
      '<div class="logo-marca"><img src="icons/icon.svg" alt="UrWater" width="64" height="64" style="border-radius:16px"/></div>' +
      "<h1>UrWater</h1>" +
      '<p class="tagline">El agua que nos une, ahora en tus manos</p>' +
      '<p class="desc">Plataforma ciudadana para reportar fugas, desabastecimiento y calidad del agua en Sucre. Conectamos a la ciudadanía con ELAPAS para una respuesta más rápida.</p>' +
      '<div class="hero-estadisticas">' +
      '<div class="hero-stats-item"><strong>+1.200</strong><span>Reportes ciudadanos</span></div>' +
      '<div class="hero-stats-item"><strong>87%</strong><span>Respuesta en 24 h</span></div>' +
      '<div class="hero-stats-item"><strong>-40%</strong><span>Tiempo de cuadrilla</span></div>' +
      "</div>" +
      '<div class="hero-ctas">' +
      '<button class="btn btn-reportar" data-accion="reportar">Reportar un Problema</button>' +
      '<button class="btn btn-blanco" data-ir="login">Ingresar a mi cuenta</button>' +
      '<button class="btn btn-blancotrans" data-ir="mapa">Ver mapa público</button>' +
      "</div>" +
      "</div>" +
      '<div class="flecha-scroll">Desliza<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></div>' +
      '<div class="olas"><svg viewBox="0 0 1440 70" preserveAspectRatio="none" style="display:block;width:100%;height:46px"><path d="M0 40c120-26 260-26 380 0s260 26 380 0 260-26 380 0 240 26 300 20v30H0Z" fill="#7dd3fc" opacity="0.35"></path><path d="M0 52c150-20 300-20 450 0s300 20 450 0 300-20 450 0 190 12 90 14v4H0Z" fill="#f8fafc"></path></svg></div>' +
      "</section>" +
      '<section class="zona-login">' +
      '<div class="contenedor">' +
      '<div class="titulo-seccion">' +
      "<h2>Reportar una avería hoy es demasiado lento</h2>" +
      "<p>Con UrWater, la ciudadanía georreferencia el problema, lo categoriza y ELAPAS llega directo al punto exacto.</p>" +
      "</div>" +
      '<div class="pasos-grid">' +
      '<div class="paso-card"><div class="paso-num">1</div><h3>Señala el problema</h3><p>Fuga, desabastecimiento, alcantarillado o calidad. Con foto, zona y ubicación exacta.</p></div>' +
      '<div class="paso-card"><div class="paso-num">2</div><h3>ELAPAS valida</h3><p>El dato llega a la cuadrilla con dirección precisa y prioridad clara.</p></div>' +
      '<div class="paso-card"><div class="paso-num">3</div><h3>Ganas puntos tras la validación</h3><p>Al validar tu caso, ELAPAS acredita puntos canjeables en descuentos de tu factura.</p></div>' +
      "</div>" +
      '<div class="tarjeta-entrada">' +
      "<h3>Sucre, una sola voz por el agua</h3>" +
      "<p>Únete a la comunidad ciudadana. Toma menos de un minuto.</p>" +
      '<button class="btn btn-reportar" data-accion="reportar" style="width:100%">Reportar un Problema</button>' +
      '<div class="nota-demo">Prototipo MVP · Los puntos se otorgan cuando ELAPAS valida tu caso</div>' +
      "</div>" +
      "</div>" +
      "</section>" +
      '<footer class="pie"><div class="contenedor">' +
      '<div class="marca">UrWater</div>' +
      "<p>Plataforma Ciudadana de Gestión, Monitoreo e Inteligencia de Datos Hídricos · Sucre, Bolivia</p>" +
      "<p>Demostración educativa — datos simulados. Ecosistema propuesto: ciudadanía + ELAPAS + Alcaldía.</p>" +
      "</div></footer>";

    const divas = $app().querySelector(".hero-divas");
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("span");
      b.className = "burbuja";
      const s = 10 + Math.random() * 26;
      b.style.width = s + "px";
      b.style.height = s + "px";
      b.style.left = Math.random() * 100 + "%";
      b.style.animationDuration = 7 + Math.random() * 7 + "s";
      b.style.animationDelay = Math.random() * 8 + "s";
      divas.appendChild(b);
    }

    $app().querySelectorAll("[data-ir]").forEach((b) => {
      b.onclick = function () { A.hab("#/" + b.getAttribute("data-ir")); };
    });
    $app().querySelectorAll("[data-accion='reportar']").forEach((b) => {
      b.onclick = A.irAReportar;
    });
  }

  /* ============================================================
     PANTALLA 2 · LOGIN (WhatsApp OTP simulado + redirect smart)
     ============================================================ */
  const OTP_DEMO = "258036";

  function login() {
    const pendienteReporte = A.estado.tareaPendiente === "reporte";
    $app().innerHTML =
      '<div class="fondo-auth">' +
      '<div class="caja-auth">' +
      '<div class="auth-logo"><img src="icons/icon.svg" alt=""/><strong>UrWater</strong></div>' +
      (pendienteReporte
        ? '<div class="banner-aviso">' + A.Iconos.alerta + "<span>Vas a reportar un problema. Inicia sesión y continuarás directo al formulario.</span></div>"
        : "") +
      '<div class="barra-pasos"><i class="activa"></i><i></i></div>' +

      '<div id="paso-1">' +
      '<span class="pill">Paso 1</span>' +
      '<h2 class="paso-titulo">Tu número de WhatsApp</h2>' +
      '<p class="paso-sub">Te enviaremos un código de verificación por WhatsApp (simulado en esta demo).</p>' +
      '<div style="height:18px"></div>' +
      '<div class="campo"><label>Número de celular</label>' +
      '<div class="grupo-icono"><span class="icono-campo">' + A.Iconos.whatsapp + '</span>' +
      '<input class="entrada" id="tel" type="tel" inputmode="tel" placeholder="7 123 4567" autocomplete="off"/></div></div>' +
      '<label class="check"><input type="checkbox" id="terminos"/><span>Acepto los <button type="button" id="ver-term" style="background:none;border:0;color:var(--azul);font-weight:700;padding:0;font-size:13px;text-decoration:underline">Términos y Condiciones</button> y la Política de Privacidad, incluyendo el consentimiento para el uso y comercialización de mis datos con fines B2G.</span></label>' +
      '<div style="height:18px"></div>' +
      '<button class="btn btn-whatsapp btn-lg" id="enviar" disabled>Enviar código por WhatsApp</button>' +
      '<div class="enlace-auth"><button type="button" id="demo-entrar" style="border:0;background:none;color:var(--azul);font-weight:800;font-size:13.5px">Entrar con cuenta demo (1 clic) · Carlitos</button></div>' +
      '<div class="enlace-auth"><a href="#/mapa">Solo explorar el mapa público →</a></div>' +
      '<div class="enlace-auth"><a href="#/admin">¿Tienes rol institucional? Panel B2G →</a></div>' +
      "</div>" +

      '<div id="paso-2" style="display:none">' +
      '<span class="pill">Paso 2</span>' +
      '<h2 class="paso-titulo">Código de verificación</h2>' +
      '<p class="paso-sub" id="otp-destino">Enviamos un código de 6 dígitos a tu WhatsApp.</p>' +
      '<div class="sim-otp">' + A.Iconos.escudo + '<span><b>Demo:</b> el código enviado es <b>' + OTP_DEMO + "</b></span></div>" +
      '<div class="caja-otp" id="caja-otp">' +
      '<input inputmode="numeric" maxlength="1"/><input inputmode="numeric" maxlength="1"/><input inputmode="numeric" maxlength="1"/><input inputmode="numeric" maxlength="1"/><input inputmode="numeric" maxlength="1"/><input inputmode="numeric" maxlength="1"/>' +
      "</div>" +
      '<button class="btn btn-primario btn-lg" id="verificar">Verificar y entrar</button>' +
      '<div class="enlace-auth"><a href="#" id="reenviar">Reenviar código</a>&nbsp;·&nbsp;<a href="#" id="cambiar">Cambiar número</a></div>' +
      "</div>" +

      "</div></div>";

    const paso1 = document.getElementById("paso-1");
    const paso2 = document.getElementById("paso-2");
    const barra2 = $app().querySelector(".barra-pasos i:last-child");
    const tel = document.getElementById("tel");
    const terminos = document.getElementById("terminos");
    const enviar = document.getElementById("enviar");
    let telefonoGuardado = "+591 700 12345";

    function validar() {
      const digitos = (tel.value.match(/\d/g) || []).join("");
      enviar.disabled = !(digitos.length >= 8 && terminos.checked);
    }
    tel.addEventListener("input", validar);
    terminos.addEventListener("change", validar);

    document.getElementById("ver-term").onclick = function (e) {
      e.preventDefault();
      A.abrirTerminos();
    };

    enviar.onclick = function () {
      const digitos = (tel.value.match(/\d/g) || []).join("");
      telefonoGuardado = "+591 " + digitos.slice(0, 8);
      paso1.style.display = "none";
      paso2.style.display = "block";
      barra2.classList.add("activa");
      document.getElementById("otp-destino").textContent = "Enviamos un código de 6 dígitos al " + telefonoGuardado + ".";
      document.getElementById("caja-otp").querySelector("input").focus();
    };

    const inputs = Array.from(document.getElementById("caja-otp").querySelectorAll("input"));
    function leerOTP() { return inputs.map(function (i) { return i.value; }).join(""); }

    inputs.forEach(function (inp, idx) {
      inp.addEventListener("input", function () {
        inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
        inp.classList.toggle("lleno", inp.value !== "");
        if (inp.value && idx < inputs.length - 1) inputs[idx + 1].focus();
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !inp.value && idx > 0) inputs[idx - 1].focus();
      });
      inp.addEventListener("paste", function (e) {
        e.preventDefault();
        const txt = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6).split("");
        txt.forEach(function (c, i) { if (inputs[i]) { inputs[i].value = c; inputs[i].classList.add("lleno"); } });
        (txt.length ? inputs[Math.min(txt.length, 5)] : inputs[0]).focus();
      });
    });

    document.getElementById("verificar").onclick = function () {
      if (leerOTP() === OTP_DEMO) exitoLogin();
      else A.notificar("Código incorrecto. Revisa la pista de la demo.", "err");
    };

    document.getElementById("reenviar").onclick = function (e) {
      e.preventDefault();
      A.notificar("Nuevo código enviado (demo): " + OTP_DEMO, "info");
    };
    document.getElementById("cambiar").onclick = function (e) {
      e.preventDefault();
      paso2.style.display = "none";
      paso1.style.display = "block";
      barra2.classList.remove("activa");
    };
    document.getElementById("demo-entrar").onclick = exitoLogin;

    function exitoLogin() {
      A.persistencia.ingresar();
      const pendiente = A.estado.tareaPendiente;
      A.estado.tareaPendiente = null;
      if (pendiente === "reporte") {
        A.estado.abrirReporte = true;
        A.notificar("Sesión iniciada. Abriendo el formulario de reporte…", "ok");
        A.hab("#/mapa");
      } else {
        A.notificar("¡Bienvenido, " + A.usuario.nombre.split(" ")[0] + "!", "ok");
        A.hab("#/dashboard");
      }
    }
  }

  /* ============================================================
     PANTALLA 2b · DASHBOARD CIUDADANO
     ============================================================ */
  const CANJES = [
    { id: 1, icono: "escudo", premio: "Bs 20 de descuento", detalle: "En tu factura de consumo ELAPAS", costo: 50 },
    { id: 2, icono: "gota", premio: "Kit ahorro de agua", detalle: "Aireadores + balde de captación certificado", costo: 120 },
    { id: 3, icono: "trofeo", premio: "Reconocimiento comunitario", detalle: "Certificado de la Alcaldía + plantón para tu barrio", costo: 80 }
  ];

  function dashboard() {
    const pts = A.estado.puntos;
    const NIVEL = 25;
    const pct = Math.min(100, Math.round((pts / NIVEL) * 100));
    const mis = A.REPORTES.filter(function (r) { return r.usuario === A.usuario.nombre; });

    $app().innerHTML =
      '<div class="fondo-civil">' +
      '<div class="contenedor" style="padding-bottom:70px">' +
      '<div class="cabecera">' +
      '<button class="btn-icono" id="btn-menu" aria-label="Abrir menú">' + A.Iconos.menu + "</button>" +
      "<div><h1>Mi espacio</h1><div class='sub'>Dashboard ciudadano</div></div>" +
      '<button class="btn-icono" id="btn-cuenta" aria-label="Mi cuenta" style="margin-left:auto">' + A.Iconos.usuario + "</button>" +
      "</div>" +

      '<div class="perfil-banner">' +
      '<div class="avatar">' + A.esc(iniciales(A.usuario.nombre)) + "</div>" +
      "<div><h2>¡Hola, " + A.esc(A.usuario.nombre.split(" ")[0]) + "!</h2><div class='rol'>Custodio del agua · Sucre</div></div>" +
      '<div class="tarjeta-puntos">' +
      '<div class="lbl">Tus puntos</div>' +
      '<div class="pts">' + pts + ' <span style="font-size:15px;opacity:.85">Pts</span></div>' +
      '<div class="barra-pts"><span style="width:' + pct + '%"></span></div>' +
      "<div style='font-size:10.5px;opacity:.85;margin-top:5px'>" + (pts >= NIVEL ? "¡Rango Custodio del Agua alcanzado!" : "Faltan " + (NIVEL - pts) + " pts para Custodio del Agua") + "</div>" +
      "</div></div>" +

      '<div class="nota-validacion">' + A.Iconos.check + "<span><b>Gamificación justa:</b> los puntos se acreditan <b>solo cuando ELAPAS valida y procesa tu caso</b> — no se ganan automáticamente al enviar un reporte.</span></div>" +

      '<section class="seccion">' +
      '<div class="seccion-cab"><h3>Canjea tus puntos</h3><span class="pill">ELAPAS</span></div>' +
      '<div class="grid-canjes">' + CANJES.map(function (c) {
      return (
        '<div class="tarjeta-canje">' +
        '<div class="canje-ico" style="background:var(--gris-200)">' + A.Iconos[c.icono] + "</div>" +
        "<h4>" + A.esc(c.premio) + "</h4>" +
        "<p>" + A.esc(c.detalle) + "</p>" +
        '<div class="costo">' + c.costo + " pts</div>" +
        '<button class="btn ' + (pts >= c.costo ? "btn-primario" : "btn-secundario") + '" data-canje="' + c.id + '" ' + (pts >= c.costo ? "" : "disabled") + ">Canjear</button>" +
        "</div>"
      );
    }).join("") + "</div></section>" +

      '<section class="seccion">' +
      '<div class="seccion-cab"><h3>Tus reportes</h3><a href="#/mapa">Ver en el mapa</a></div>' +
      '<div class="lista-reportes">' +
      (mis.length
        ? mis.map(filaReporte).join("")
        : "<p style='color:var(--plomo-claro);font-size:14px'>Todavía no reportaste nada. Tu primer caso suma +5 puntos cuando ELAPAS lo valide.</p>") +
      "</div></section>" +

      "</div></div>";

    $app().querySelector("#btn-menu").onclick = abrirMenuPrincipal;
    $app().querySelector("#btn-cuenta").onclick = function () { A.hab("#/cuenta"); };

    $app().querySelectorAll("[data-canje]").forEach(function (b) {
      b.onclick = function () {
        const c = CANJES.find(function (x) { return x.id === +b.getAttribute("data-canje"); });
        A.persistencia.sumarPuntos(-c.costo);
        A.notificar("¡Canje realizado! Te enviamos tu " + c.premio + " a WhatsApp (demo).", "ok");
        dashboard();
      };
    });

    $app().querySelectorAll(".fila-reporte").forEach(function (f) {
      f.onclick = function () {
        const id = f.getAttribute("data-id");
        const r = A.REPORTES.find(function (x) { return x.id === id; });
        if (r) A.ver.detalleReporte(r.id);
      };
    });
  }

  function iniciales(nombre) {
    const partes = String(nombre || "").split(" ").filter(Boolean);
    const primeras = partes.slice(0, 2).map(function (w) { return w.charAt(0); }).join("");
    return (primeras || "U").toUpperCase();
  }

  function filaReporte(r) {
    const col = { critico: "#fee2e2", moderado: "#fef3c7", leve: "#dcfce7" }[r.severidad] || "#e2e8f0";
    return (
      '<div class="fila-reporte" data-id="' + A.esc(r.id) + '">' +
      '<div class="fila-ico" style="background:' + col + ';color:var(--plomo)">' + A.categoriaIcono(A.problemasDe(r)[0].categoria) + "</div>" +
      '<div class="f-txt"><strong>' + A.esc(A.etiquetaReporte(r)) + " · " + A.esc(r.barrio) + "</strong>" +
      "<small>" + A.esc(r.descripcion) + "</small></div>" +
      '<div style="text-align:right">' + A.chipEstado(r.estado) + '<div class="fecha" style="margin-top:5px">' + A.esc(A.fechaCorta(r.fecha)) + "</div></div>" +
      "</div>"
    );
  }

  function abrirMenuPrincipal() {
    A.abrirMenu([
      { titulo: "General", items: [
        { icono: "gota", etiqueta: "Inicio", alClick: function () { A.hab("#/"); } },
        { icono: "mapa", etiqueta: "Mapa (vista de calor)", alClick: function () { A.hab("#/mapa"); } },
        { icono: "historial", etiqueta: "Historial de reportes", alClick: abrirHistorial },
        { icono: "trofeo", etiqueta: "Mis puntos y canjes", alClick: function () { A.hab("#/dashboard"); } },
        { icono: "usuario", etiqueta: "Mi cuenta", alClick: function () { A.hab("#/cuenta"); } }
      ]},
      { titulo: "Institucional", items: [
        { icono: "ext", etiqueta: "ELAPAS · Empresa Local de Agua Potable", alClick: function () { window.open("https://www.elapas.gob.bo/", "_blank"); } },
        { icono: "admin", etiqueta: "Panel administrativo B2G", alClick: function () { A.hab("#/admin"); } }
      ]},
      { titulo: "Cuenta", items: [
        { icono: "descarga", etiqueta: "Instalar la app", alClick: function () { A.instalacion.prompt("Instalando UrWater…"); } },
        { icono: "salir", etiqueta: "Cerrar sesión", riesgo: true, alClick: function () {
          A.persistencia.salir();
          A.notificar("Sesión cerrada.");
          A.hab("#/login");
        }}
      ]}
    ]);
  }

  function abrirHistorial() {
    const mis = A.REPORTES.filter(function (r) { return r.usuario === A.usuario.nombre; });
    const filas = mis.length
      ? mis.map(function (r) {
          return (
            "<div class='fila-reporte' style='cursor:default;margin-bottom:8px'>" +
            '<div class="fila-ico" style="background:var(--gris-200)">' + A.categoriaIcono(A.problemasDe(r)[0].categoria) + "</div>" +
            '<div class="f-txt"><strong>' + A.esc(r.id) + " · " + A.esc(A.etiquetaReporte(r)) + "</strong>" +
            "<small>" + A.esc(r.descripcion) + "</small></div>" +
            '<div style="text-align:right">' + A.chipEstado(r.estado) + '<div class="fecha" style="margin-top:5px">' + A.esc(A.fechaCorta(r.fecha)) + "</div></div>" +
            "</div>"
          );
        }).join("")
      : "<p style='color:var(--plomo-claro)'>Aún no tienes reportes.</p>";

    A.abrirModal({
      titulo: "Historial de reportes (" + mis.length + ")",
      cuerpo:
        '<div style="max-height:46vh;overflow-y:auto">' + filas +
        '<div class="nota-demo" style="margin-top:12px;font-size:12px;color:var(--plomo-claro)">Gamificación honesta: cada caso validado por ELAPAS otorga <b>+5 puntos</b>.</div>' +
        "</div>"
    });
  }

  /* ============================================================
     PANTALLA 3 · MI CUENTA (perfil profesional)
     ============================================================ */
  function cuenta() {
    const cambios = A.persistencia.cambiosDisponibles();
    const sinCambios = cambios <= 0;
    $app().innerHTML =
      '<div class="fondo-civil">' +
      '<div class="contenedor" style="padding-bottom:70px">' +
      '<div class="cabecera">' +
      '<button class="btn-icono" id="btn-volver" aria-label="Volver">' + A.Iconos.atras + "</button>" +
      "<div><h1>Mi cuenta</h1><div class='sub'>Perfil y configuraciones</div></div>" +
      "</div>" +

      '<div class="perfil-banner">' +
      '<div class="avatar">' + A.esc(iniciales(A.usuario.nombre)) + "</div>" +
      "<div><h2>" + A.esc(A.usuario.nombre) + "</h2>" +
      "<div class='rol'>" + A.esc(A.usuario.telefono) + " · Verificado " + A.Iconos.check + "</div></div>" +
      "</div>" +

      '<section class="seccion">' +
      '<div class="seccion-cab"><h3>Información personal</h3></div>' +
      '<div class="tarjeta-seccion">' +
      '<div class="cuenta-fila columna">' +
      "<label class='etiqueta'>Nombre de usuario</label>" +
      '<input class="entrada" id="inp-nombre" value="' + A.esc(A.usuario.nombre) + '" maxlength="30" ' + (sinCambios ? "disabled" : "") + "/>" +
      (sinCambios
        ? '<div class="aviso-cambios agotado">' + A.Iconos.alerta + " Límite alcanzado: ya no puedes cambiar tu nombre.</div>"
        : '<div class="aviso-cambios">' + A.Iconos.editar + " Te quedan <b>" + cambios + "</b> cambio" + (cambios === 1 ? "" : "s") + " de nombre (cambios limitados).</div>") +
      '<button class="btn btn-primario" id="btn-guardar-nombre" style="margin-top:10px" ' + (sinCambios ? "disabled" : "") + ">Guardar nombre</button>" +
      "</div>" +
      '<div class="cuenta-fila"><div><div class="etiqueta">Número de WhatsApp</div><div class="valor">' + A.esc(A.usuario.telefono) + "</div></div>" +
      '<span class="chip chip-resuelto">' + A.Iconos.check + " Verificado</span></div>" +
      "</div></section>" +

      '<section class="seccion">' +
      '<div class="seccion-cab"><h3>Preferencias</h3></div>' +
      '<div class="tarjeta-seccion">' +
      '<div class="cuenta-fila"><div><div class="etiqueta">Notificaciones por WhatsApp</div><div class="valor">Estado de tus reportes y canjes</div></div><label class="switch"><input type="checkbox" id="sw1" checked/><span class="slider"></span></label></div>' +
      '<div class="cuenta-fila"><div><div class="etiqueta">Alertas de mi barrio</div><div class="valor">Cortes programados cerca de ti</div></div><label class="switch"><input type="checkbox" id="sw2" checked/><span class="slider"></span></label></div>' +
      '<div class="cuenta-fila"><div><div class="etiqueta">Boletín institucional</div><div class="valor">Avances del servicio de agua</div></div><label class="switch"><input type="checkbox" id="sw3"/><span class="slider"></span></label></div>' +
      "</div></section>" +

      '<section class="seccion">' +
      '<div class="seccion-cab"><h3>Datos y privacidad</h3></div>' +
      '<div class="tarjeta-seccion">' +
      '<div class="cuenta-fila"><div><div class="etiqueta">Consentimiento de datos</div><div class="valor">Uso y comercialización B2G de los datos que generas</div></div>' +
      '<button class="btn btn-secundario" id="btn-term-micuenta" style="padding:8px 14px;font-size:12.5px">Ver términos</button></div>' +
      '<div class="cuenta-fila"><div><div class="etiqueta">Descargar mis datos</div><div class="valor">Copia de tus reportes (demo)</div></div>' +
      '<button class="btn btn-secundario" id="btn-descargar" style="padding:8px 14px;font-size:12.5px">Descargar</button></div>' +
      "<div class='nota-privacidad'>" + A.Iconos.escudo + "<span>Tu ubicación y descripciones se agregan al mapa de calor público: en la vista ciudadana nunca se muestra tu caso individual.</span></div>" +
      "</div></section>" +

      '<button class="btn btn-riesgo btn-lg" id="btn-cerrar">' + A.Iconos.salir + " Cerrar sesión</button>" +

      "</div></div>";

    $app().querySelector("#btn-volver").onclick = function () { A.hab("#/dashboard"); };
    $app().querySelector("#btn-cerrar").onclick = function () {
      A.persistencia.salir();
      A.notificar("Sesión cerrada.");
      A.hab("#/login");
    };
    $app().querySelector("#btn-term-micuenta").onclick = A.abrirTerminos;
    $app().querySelector("#btn-descargar").onclick = function () {
      A.notificar("Se generó tu exportación de datos (demo).", "ok");
    };
    ["#sw1", "#sw2", "#sw3"].forEach(function (sel) {
      const sw = $app().querySelector(sel);
      sw.addEventListener("change", function () {
        A.notificar("Preferencia actualizada (demo).", "info");
      });
    });

    $app().querySelector("#btn-guardar-nombre").onclick = function () {
      const r = A.persistencia.actualizarNombre($app().querySelector("#inp-nombre").value);
      if (!r.ok) {
        A.notificar(r.motivo, "err");
        return;
      }
      A.notificar("Nombre actualizado. Te quedan " + r.quedan + " cambios.", "ok");
      cuenta();
    };
  }

  /* ============================================================
     PANTALLA 4 · MAPA PÚBLICO (círculos no interactivos + formulario de reporte)
     ============================================================ */
  function mapa() {
    const autenticado = !!A.estado.auth;
    const conReporte = (autenticado && (A.estado.abrirReporte === true)) || false;
    $app().innerHTML =
      '<div class="fondo-mapa">' +
      '<div class="cabecera-mapa">' +
      '<button class="btn-icono" id="btn-menu-map" aria-label="Menú">' + A.Iconos.menu + "</button>" +
      '<div class="titulo-mapa"><strong>Mapa del agua · Sucre</strong><span>Casos ciudadanos · círculos por severidad</span></div>' +
      '<button class="btn-icono" id="btn-perfil-map" aria-label="Cuenta">' + A.Iconos.usuario + "</button>" +
      "</div>" +
      '<div class="mapa-contenedor" id="mapa-contenedor"><div id="mapa" class="mapa"></div></div>' +
      '<div class="leyenda mapa-leyenda">' +
      "<b class='leyenda-titulo'>Severidad de reportes</b>" +
      "<span><i style='background:#dc2626;opacity:.6'></i>Crítico</span>" +
      "<span><i style='background:#f59e0b;opacity:.6'></i>Moderado</span>" +
      "<span><i style='background:#38bdf8;opacity:.6'></i>Leve</span>" +
      "<span><i style='background:#16a34a;opacity:.6'></i>Resuelto</span>" +
      '</div>' +
      '<div class="fab-barra">' +
      "<span class='fab-texto'>¿Ves una fuga o un problema con el agua?</span>" +
      '<button class="fab" id="btn-reportar-mapa" ' + (autenticado ? "" : "") + ">" + A.Iconos.marcaPos + "<strong>Reportar aquí</strong></button>" +
      "</div>" +
      "</div>";

    $app().querySelector("#btn-menu-map").onclick = autenticado ? abrirMenuPrincipal : null;
    if (!autenticado) {
      $app().querySelector("#btn-menu-map").onclick = function () {
        A.abrirMenu([
          { titulo: "Público", items: [
            { icono: "gota", etiqueta: "Inicio", alClick: function () { A.hab("#/"); } },
            { icono: "mapa", etiqueta: "Mapa de calor", alClick: function () { A.hab("#/mapa"); } },
            { icono: "login", etiqueta: "Ingresar / Registrarse", alClick: function () { A.hab("#/login"); } }
          ]},
          { titulo: "Institucional", items: [
            { icono: "admin", etiqueta: "Panel administrativo B2G", alClick: function () { A.hab("#/admin"); } }
          ]}
        ]);
      };
    }
    $app().querySelector("#btn-perfil-map").onclick = function () {
      if (autenticado) A.hab("#/cuenta");
      else { A.estado.tareaPendiente = null; A.hab("#/login"); }
    };

    const abrirForm = function () {
      if (!autenticado) {
        A.estado.tareaPendiente = "reporte";
        A.hab("#/login");
      } else {
        modalReporte(null);
      }
    };

    $app().querySelector("#btn-reportar-mapa").onclick = abrirForm;

    A.mapaModulo.iniciar("mapa", {
      interactivo: false,
      reintentar: function () { A.ver.mapa(); },
      alIniciar: function () {
        setTimeout(function () {
          if (A.mapaModulo && A.mapaModulo.forzarRedimension) A.mapaModulo.forzarRedimension();
        }, 40);
        if (conReporte) {
          A.estado.abrirReporte = false;
          modalReporte(null);
        }
      }
    });
  }

  /* ============================================================
     MODAL · NUEVO REPORTE (multicaso + marcador pin único)
     ============================================================ */
  function modalReporte(reporteEditar) {
    const modoEdicion = !!reporteEditar;
    const estado = {
      lat: reporteEditar ? reporteEditar.lat : null,
      lng: reporteEditar ? reporteEditar.lng : null,
      barrio: reporteEditar ? reporteEditar.barrio : "",
      problemas: modoEdicion
        ? A.problemasDe(reporteEditar).map(function (p) {
            return { categoria: p.categoria, severidad: p.severidad, descripcion: p.descripcion };
          })
        : [crearProblema()],
      archivos: []
    };

    const esOtro = !!estado.barrio && A.BARRIOS.indexOf(estado.barrio) === -1;

    let mapaMini = null, marcadorPin = null;

    function crearProblema() {
      return { categoria: "", severidad: "moderado", descripcion: "" };
    }

    function estadoListo() {
      const zonaOk = estado.barrio.trim().length >= 2;
      const locOk = estado.lat !== null && estado.lng !== null;
      const probsOk = estado.problemas.length > 0 && estado.problemas.every(function (p) {
        return p.categoria && p.descripcion.trim().length >= 10;
      });
      return zonaOk && locOk && probsOk;
    }

    function colocarMarca(lat, lng) {
      if (marcadorPin && mapaMini) { mapaMini.removeLayer(marcadorPin); marcadorPin = null; }
      if (!mapaMini) return;
      marcadorPin = L.circleMarker([lat, lng], {
        radius: 11,
        color: "#ffffff",
        weight: 3,
        fillColor: "#0369a1",
        fillOpacity: 0.7
      }).addTo(mapaMini);
    }

    function renderProblemas() {
      const cont = document.getElementById("lista-problemas");
      if (!cont) return;
      const CATS = A.CATEGORIAS;
      cont.innerHTML = estado.problemas.map(function (p, idx) {
        const opts = CATS.map(function (k) {
          return '<option value="' + k.id + '"' + (p.categoria === k.id ? " selected" : "") + ">" +
            A.esc(A.categoriaNombre(k.id)) + "</option>";
        }).join("");
        const sevOpts = ["leve", "moderado", "critico"].map(function (s) {
          return '<option value="' + s + '"' + (p.severidad === s ? " selected" : "") + ">" + s.charAt(0).toUpperCase() + s.slice(1) + "</option>";
        }).join("");
        return (
          '<div class="problema-card" data-idx="' + idx + '">' +
          '<div class="problema-cab">' +
          "<strong>Problema " + (idx + 1) + "</strong>" +
          (estado.problemas.length > 1
            ? '<button type="button" class="btn-quitar-problema" data-quitar="' + idx + '" aria-label="Quitar">' + A.Iconos.borrar + " Quitar</button>"
            : "") +
          "</div>" +
          '<div class="campo"><label>Categoría</label>' +
          '<div class="grupo-icono"><span class="icono-campo">' + A.categoriaIcono(p.categoria || "fuga") + "</span>" +
          '<select class="entrada" data-campo="categoria">' + opts + "</select></div></div>" +
          '<div class="fila-dos">' +
          '<div class="campo"><label>Severidad</label><select class="entrada" data-campo="severidad">' + sevOpts + "</select></div>" +
          "</div>" +
          '<div class="campo"><label>Descripción</label>' +
          '<textarea class="entrada" rows="2" maxlength="240" placeholder="Ej.: la fuga lleva 2 días, el agua corre por toda la vereda." data-campo="descripcion">' +
          A.esc(p.descripcion) + "</textarea>" +
          '<div class="cont-char">' + (240 - p.descripcion.length) + " caracteres disponibles</div></div>" +
          "</div>"
        );
      }).join("") +
        '<button type="button" class="btn-nuevo-problema" id="btn-nuevo-problema">' + A.Iconos.mas + " Añadir otro problema a este reporte</button>";

      cont.querySelectorAll("[data-campo]").forEach(function (el) {
        el.addEventListener("change", function () {
          const idx = +el.closest(".problema-card").getAttribute("data-idx");
          const campo = el.getAttribute("data-campo");
          estado.problemas[idx][campo] = el.value;
          if (campo === "descripcion") {
            const contador = el.parentNode.querySelector(".cont-char");
            if (contador) contador.textContent = (240 - el.value.length) + " caracteres disponibles";
          }
          actualizarBoton();
        });
      });
      cont.querySelectorAll("[data-quitar]").forEach(function (b) {
        b.onclick = function () {
          const idx = +b.getAttribute("data-quitar");
          estado.problemas.splice(idx, 1);
          renderProblemas();
          actualizarBoton();
        };
      });
      document.getElementById("btn-nuevo-problema").onclick = function () {
        estado.problemas.push(crearProblema());
        renderProblemas();
      };
    }

    function actualizarBoton() {
      const btn = document.getElementById("modal-ok");
      if (btn) btn.disabled = !estadoListo();
    }

    const cuerpo =
      '<div class="form-reporte">' +
      '<div class="banner-multicaso">' + A.Iconos.mazo + "<span>Puedes reportar <b>uno o varios problemas</b> en la misma ubicación, todo en una sola solicitud.</span></div>" +

      '<div class="field-map">' +
      '<div class="campo"><label>Ubicación exacta</label>' +
      '<div class="mapa-mini" id="mapa-mini"></div>' +
      '<div class="hint-ubicacion">Toca el mapa para soltar el marcador <b>único</b>. ' + (estado.lat && estado.lng ? "La posición fue cargada desde el reporte original." : "También puedes usar el botón de GPS.") + "</div>" +
      '<div class="fila-dos">' +
      "<div><label>Latitud</label><input class='entrada' id='lat-input' readonly value='" + (estado.lat !== null ? Number(estado.lat).toFixed(5) : "") + "'/></div>" +
      "<div><label>Longitud</label><input class='entrada' id='lng-input' readonly value='" + (estado.lng !== null ? Number(estado.lng).toFixed(5) : "") + "'/></div>" +
      "</div>" +
      '<button type="button" class="btn btn-secundario" id="btn-gps">' + A.Iconos.gps + " Usar mi ubicación (GPS)</button>" +
      "</div>" +

      '<div class="campo"><label>Zona o barrio</label>' +
      '<div class="grupo-icono"><span class="icono-campo">' + A.Iconos.pin + "</span>" +
      '<select class="entrada" id="sel-barrio"><option value="">Selecciona tu zona o barrio…</option>' +
      A.BARRIOS.map(function (b) {
        return '<option value="' + A.esc(b) + '"' + (estado.barrio === b ? " selected" : "") + ">" + A.esc(b) + "</option>";
      }).join("") +
      '<option value="__otro__"' + (esOtro ? " selected" : "") + ">Otro (escribe tu zona)</option>" +
      "</select></div>" +
      '<div class="caja-barrio-otro" id="caja-barrio-otro"' + (esOtro ? "" : " style='display:none'") + ">" +
      '<input class="entrada" id="txt-barrio-otro" maxlength="40" placeholder="Escribe la zona o barrio exacto" value="' + A.esc(esOtro ? estado.barrio : "") + '"/>' +
      '<div class="hint-ubicacion">Si tu zona no está en la lista, escríbela y quedará georreferenciada.</div>' +
      "</div></div>" +

      '<div class="campo"><label>Problemas detectados</label><div id="lista-problemas"></div></div>' +
      '<div class="campo"><label>Evidencia (opcional · fotos o video)</label>' +
      '<label class="sube-foto" id="lbl-foto">' + A.Iconos.camara + "<span>Tomar foto o adjuntar video</span><input type='file' accept='image/*,video/*' id='input-foto' multiple hidden/></label>" +
      '<div id="preview-fotos"></div></div>' +
      "</div>";

    A.abrirModal({
      titulo: modoEdicion ? "Editar reporte" : "Nuevo reporte ciudadano",
      cuerpo: cuerpo,
      alAbrir: function () {
        const mini = document.getElementById("mapa-mini");
        function borrarMarcador() {
          if (marcadorPin && mapaMini) { mapaMini.removeLayer(marcadorPin); marcadorPin = null; }
        }
        if (!L) {
          mini.innerHTML = "<div class='hint-ubicacion'>Mapa no disponible. Intenta conectarte a internet.</div>";
          return;
        }
        mapaMini = L.map(mini, { zoomControl: false, attributionControl: false }).setView([-19.0427, -65.2593], 14);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(mapaMini);
        mini.addEventListener("click", function (e) {
          const p = mapaMini.mouseEventToContainerPoint(e);
          const ll = mapaMini.containerPointToLatLng(p);
          estado.lat = ll.lat;
          estado.lng = ll.lng;
          colocarMarca(estado.lat, estado.lng);
          document.getElementById("lat-input").value = Number(estado.lat).toFixed(5);
          document.getElementById("lng-input").value = Number(estado.lng).toFixed(5);
          actualizarBoton();
        });
        if (estado.lat && estado.lng) {
          mapaMini.setView([estado.lat, estado.lng], 15);
          colocarMarca(estado.lat, estado.lng);
        }
        setTimeout(function () { if (mapaMini) mapaMini.invalidateSize(); }, 250);

        document.getElementById("btn-gps").onclick = function () {
          if (!navigator.geolocation) { A.notificar("Tu navegador no soporta GPS.", "err"); return; }
          navigator.geolocation.getCurrentPosition(
            function (pos) {
              estado.lat = pos.coords.latitude;
              estado.lng = pos.coords.longitude;
              borrarMarcador();
              if (mapaMini) {
                mapaMini.setView([estado.lat, estado.lng], 16);
                colocarMarca(estado.lat, estado.lng);
              }
              document.getElementById("lat-input").value = Number(estado.lat).toFixed(5);
              document.getElementById("lng-input").value = Number(estado.lng).toFixed(5);
              actualizarBoton();
            },
            function () { A.notificar("No pudimos obtener tu ubicación. Toca el mapa.", "err"); },
            { enableHighAccuracy: true, timeout: 10000 }
          );
        };

        const selBarrio = document.getElementById("sel-barrio");
        const cajaOtro = document.getElementById("caja-barrio-otro");
        const txtOtro = document.getElementById("txt-barrio-otro");
        selBarrio.onchange = function () {
          if (this.value === "__otro__") {
            cajaOtro.style.display = "block";
            estado.barrio = txtOtro.value.trim();
          } else {
            cajaOtro.style.display = "none";
            estado.barrio = this.value;
          }
          actualizarBoton();
        };
        txtOtro.addEventListener("input", function () {
          estado.barrio = this.value.trim();
          actualizarBoton();
        });

        document.getElementById("input-foto").onchange = function () {
          const fs = this.files;
          const prev = document.getElementById("preview-fotos");
          const esVideo = (fi) => fi.type.indexOf("video") === 0;
          for (let i = 0; i < fs.length; i++) {
            const fi = fs[i];
            if (!esVideo(fi) && fi.type.indexOf("image") !== 0) continue;
            estado.archivos.push({ nombre: fi.name, tamaño: Math.round(fi.size / 1024), tipo: esVideo(fi) ? "video" : "imagen" });
            if (esVideo(fi)) {
              const chipV = document.createElement("span");
              chipV.className = "chip chip-video";
              chipV.textContent = "▶ " + fi.name + " (" + Math.round(fi.size / 1024) + " KB)";
              prev.appendChild(chipV);
            } else {
              const imgF = document.createElement("img");
              imgF.src = URL.createObjectURL(fi);
              imgF.width = 70;
              imgF.height = 70;
              imgF.style.objectFit = "cover";
              imgF.style.borderRadius = "10px";
              prev.appendChild(imgF);
            }
          }
          A.notificar("Se adjuntaron " + estado.archivos.length + " archivo(s) de evidencia. (demo)", "info");
        };

        renderProblemas();
        actualizarBoton();
      },
      alConfirmar: function (modal, botones) {
        if (!estadoListo()) { A.notificar("Completa zona, ubicación y cada problema (mín. 10 caracteres).", "err"); return; }
        const severidad = A.severidadMax(estado.problemas);
        const categoria = estado.problemas.length > 1 ? "multicaso" : estado.problemas[0].categoria;
        const descripcion = estado.problemas.map(function (p, i) {
          return (estado.problemas.length > 1 ? (i + 1) + ") " : "") + A.categoriaNombre(p.categoria) + " (severidad " + p.severidad + "): " + p.descripcion.trim();
        }).join(" • ");
        const b = (extras) => Object.assign({
          id: modoEdicion ? reporteEditar.id : A.generarId(),
          usuario: A.usuario.nombre,
          categoria: categoria,
          severidad: severidad,
          descripcion: descripcion,
          lat: Number(estado.lat.toFixed(6)),
          lng: Number(estado.lng.toFixed(6)),
          estado: "enviado",
          barrio: estado.barrio,
          problemas: estado.problemas.map(function (p) {
            return { categoria: p.categoria, severidad: p.severidad, descripcion: p.descripcion.trim() };
          }),
          fecha: new Date().toISOString()
        }, extras || {});
        const guardado = modoEdicion
          ? A.persistencia.editarReporte(reporteEditar.id, b({ fecha: reporteEditar.fecha }))
          : A.persistencia.nuevoReporte(b());
        if (!guardado.ok) { A.notificar(guardado.motivo, "err"); return; }
        if (!modoEdicion) {
          const r = guardado.reporte;
          A.estado.ultimoEnvio = r.id;
          A.notificar(
            "Reporte registrado. ELAPAS validará tu caso y acreditará los puntos tras su procesamiento.",
            "ok", 5200
          );
        } else {
          A.notificar("Reporte actualizado.", "ok");
        }
        if (A.mapaModulo && A.mapaModulo.pintar) A.mapaModulo.pintar();
        modal.remove();
      },
      botones: { ok: modoEdicion ? "Guardar cambios" : "Enviar reporte" }
    });
  }

  /* ============================================================
     MODAL · DETALLE (versión pública, SEGURO: sin datos sensibles)
     ============================================================ */
  function detalleReporte(id) {
    const r = A.REPORTES.find(function (x) { return x.id === id; });
    if (!r) return;
    A.abrirModal({
      titulo: "Reporte " + A.esc(r.id),
      cuerpo:
        '<div class="detalle-seguro">' +
        '<div class="fila-dos">' +
        '<div class="campo"><label>Categoría</label><div class="valor"><b>' + A.esc(A.etiquetaReporte(r)) + "</b></div></div>" +
        "<div class='campo'><label>Severidad</label><div class='valor'>" + A.chipSeveridad(r.severidad) + "</div></div>" +
        "</div>" +
        '<div class="campo"><label>Zona</label><div class="valor">' + A.esc(r.barrio) + "</div></div>" +
        (r.problemas && r.problemas.length > 1
          ? "<div class='campo'><label>Problemas (multicaso)</label><div class='valor'>" +
            r.problemas.map(function (p) { return "• " + A.categoriaNombre(p.categoria) + " (“" + A.esc(p.descripcion) + "”)"; }).join("<br/>") +
            "</div></div>"
          : '<div class="campo"><label>Descripción</label><div class="valor">' + A.esc(r.descripcion) + "</div></div>") +
        '<div class="nota-privacidad">' + A.Iconos.escudo + "<span>Vista pública anonimizada: la ubicación aparece borrosa y el autor está oculto.</span></div>" +
        '<div class="nota-validacion">' + A.Iconos.check + "<span>" + (r.estado === "validado" ? "Caso validado por ELAPAS." : "Caso en evaluación.") + "</span></div>" +
        "</div>"
    });
  }

  /* ============================================================
     PANTALLA 5 · ADMIN (B2G — datos completos, coordenadas reales)
     ============================================================ */
  function admin() {
    if (!A.estado.auth || !A.usuario.admin) {
      $app().innerHTML =
        '<div class="fondo-admin">' +
        '<div class="contenedor" style="padding:40px 18px">' +
        '<div class="admin-intro">' +
        '<div class="ingresar-ico">' + A.Iconos.escudo + "</div>" +
        "<h2>Panel Administrativo B2G</h2>" +
        "<p>Reservado al personal autorizado de ELAPAS, la Alcaldía de Sucre y cuadrillas de mantenimiento suscriptoras.</p>" +
        "<p style='color:var(--azul)'>Para la demo entra con la cuenta institucional.</p>" +
        '<button class="btn btn-primario btn-lg" id="btn-entrar-admin">' + A.Iconos.login + " Entrar como administrador</button>" +
        "</div></div></div>";
      $app().querySelector("#btn-entrar-admin").onclick = function () {
        A.persistencia.admin();
        admin();
      };
      return;
    }

    const filtro = document.getElementById("filtro-admin");
    const selFiltro = filtro ? filtro.value : "todos";
    const datos = selFiltro === "todos"
      ? A.REPORTES.slice()
      : A.REPORTES.filter(function (r) { return r.estado === selFiltro; });
    const porEstado = {};
    A.REPORTES.forEach(function (r) { porEstado[r.estado] = (porEstado[r.estado] || 0) + 1; });
    const contTotal = A.REPORTES.length;
    const contEnviados = porEstado["enviado"] || 0;
    const contValidados = porEstado["validado"] || 0;
    const contResueltos = porEstado["resuelto"] || 0;
    const porSev = { leve: 0, moderado: 0, critico: 0 };
    A.REPORTES.forEach(function (r) {
      const s = A.severidadMax(A.problemasDe(r).map(function (p) { return p.severidad; }));
      porSev[s] = (porSev[s] || 0) + 1;
    });

    $app().innerHTML =
      '<div class="fondo-admin">' +
      '<div class="contenedor" style="padding-bottom:80px">' +
      '<header class="admin-top">' +
      '<button class="btn-icono" id="btn-back-admin" aria-label="Volver">' + A.Iconos.atras + "</button>" +
      '<div class="titulo-mapa"><strong>Panel ELAPAS · B2G</strong><span>Inteligencia de datos hídricos</span></div>' +
      '<button class="btn-icono" id="btn-salir-admin" aria-label="Cerrar sesión">' + A.Iconos.salir + "</button>" +
      "</header>" +

      '<div class="contadores">' +
      '<div class="contador"><span>Total</span><b>' + contTotal + "</b></div>" +
      '<div class="contador cont-enviado"><span>Enviados</span><b>' + contEnviados + "</b></div>" +
      '<div class="contador cont-validado"><span>Validados</span><b>' + contValidados + "</b></div>" +
      '<div class="contador cont-resuelto"><span>Resueltos</span><b>' + contResueltos + "</b></div>" +
      "</div>" +

      '<div class="admin-acciones">' +
      '<div class="mini-severidad">' +
      '<span class="chip chip-leve" id="cnt-leve">' + A.Iconos.check + " Leves: " + porSev.leve + "</span>" +
      '<span class="chip chip-moderado" id="cnt-moderado">Moderados: ' + porSev.moderado + "</span>" +
      '<span class="chip chip-critico" id="cnt-critico">Críticos: ' + porSev.critico + "</span>" +
      "</div>" +
      '<button class="btn btn-primario btn-map-admin" id="btn-ver-mapa">' + A.Iconos.mapa + " Ver Mapa de Casos</button>" +
      "</div>" +

      '<div class="fila-dos" style="align-items:center;margin:16px 0">' +
      '<select class="entrada" id="filtro-admin" style="margin:0">' +
      '<option value="todos"' + (selFiltro === "todos" ? " selected" : "") + ">Todos los reportes</option>" +
      '<option value="enviado"' + (selFiltro === "enviado" ? " selected" : "") + ">Enviados</option>" +
      '<option value="validado"' + (selFiltro === "validado" ? " selected" : "") + ">Validados</option>" +
      '<option value="en_revision"' + (selFiltro === "en_revision" ? " selected" : "") + ">En revisión</option>" +
      '<option value="en_atencion"' + (selFiltro === "en_atencion" ? " selected" : "") + ">En atención</option>" +
      '<option value="resuelto"' + (selFiltro === "resuelto" ? " selected" : "") + ">Resueltos</option>" +
      "</select>" +
      '<span class="chip chip-neutro" id="contador-filtro">' + datos.length + " caso" + (datos.length === 1 ? "" : "s") + "</span>" +
      "</div>" +

      '<div class="admin-nota">' + A.Iconos.datos + "<span><b>Vista B2G:</b> aquí se muestran coordenadas reales y datos completos. La vista ciudadana es anonimizada.</span></div>" +

      '<div class="tabla-envoltura">' +
      '<table class="tabla-reportes">' +
      "<thead><tr>" +
      "<th>ID</th><th>Fecha</th><th>Barrio / Zona</th><th>Problema</th><th>Severidad</th><th>Coordenadas</th><th>Reportó</th><th>Estado</th><th>Acciones</th>" +
      "</tr></thead><tbody>" +
      (datos.length
        ? datos.map(function (r) {
            const probs = A.problemasDe(r);
            const primer = probs[0];
            const extraProbs = "" +
              (probs.slice(1).map(function (p) {
                return "<small>+ " + A.esc(A.categoriaNombre(p.categoria)) + " (" + p.severidad + ")</small>";
              }).join("")) +
              (probs.length > 1 ? "<small class='chip-multicaso'>multicaso</small>" : "");
            return (
              "<tr>" +
              "<td><b>" + A.esc(r.id) + "</b></td>" +
              "<td>" + A.esc(A.fechaCorta(r.fecha)) + "</td>" +
              "<td>" + A.esc(r.barrio) + "</td>" +
              "<td><div>" + A.esc(A.categoriaNombre(primer.categoria)) + "</div>" + extraProbs + "</td>" +
              "<td>" + A.chipSeveridad(r.severidad) + "</td>" +
              "<td class='coord'>" + Number(r.lat).toFixed(4) + ", " + Number(r.lng).toFixed(4) + "</td>" +
              "<td>" + A.esc(r.usuario) + "</td>" +
              "<td>" + A.chipEstado(r.estado) + "</td>" +
              "<td>" +
              (r.estado === "enviado"
                ? '<button class="btn btn-chico btn-primario" data-validar="' + A.esc(r.id) + '">Validar</button>'
                : "") +
              (r.estado === "validado"
                ? '<button class="btn btn-chico btn-verde" data-resolver="' + A.esc(r.id) + '">Resolver</button>'
                : "") +
              '<button class="btn btn-chico btn-tono" data-ver-admin="' + A.esc(r.id) + '" style="margin-left:5px">Ver</button>' +
              "</td>" +
              "</tr>"
            );
          }).join("")
        : '<tr><td colspan="9" class="vacio">Sin reportes para este filtro.</td></tr>') +
      "</tbody></table>" +
      "</div>" +

      "</div></div>";

    $app().querySelector("#btn-back-admin").onclick = function () { A.hab(A.estado.auth ? "#/dashboard" : "#/"); };
    $app().querySelector("#btn-salir-admin").onclick = function () {
      A.persistencia.salir();
      A.hab("#/login");
    };
    $app().querySelector("#filtro-admin").onchange = function () { admin(); };
    const btnMapa = $app().querySelector("#btn-ver-mapa");
    if (btnMapa) btnMapa.onclick = function () { A.hab("#/admin-mapa"); };

    $app().querySelectorAll("[data-validar]").forEach(function (b) {
      b.onclick = function () {
        const id = b.getAttribute("data-validar");
        A.persistencia.cambiarEstado(id, "validado");
        A.notificar("Caso " + id + " validado. Ya puede resolver la cuadrilla.", "ok");
        admin();
      };
    });

    $app().querySelectorAll("[data-resolver]").forEach(function (b) {
      b.onclick = function () {
        const id = b.getAttribute("data-resolver");
        const guardado = A.persistencia.cambiarEstado(id, "resuelto");
        const r = guardado.ok ? guardado.reporte : null;
        if (!r) { A.notificar(guardado.motivo || "No se pudo resolver el caso.", "err"); return; }
        if (r.usuario === A.usuario.nombre) {
          A.persistencia.sumarPuntos(5);
          A.notificar("Caso resuelto. ELAPAS hizo efectivo el criterio de acreditación: el reportante (" + r.usuario + ") recibió +5 puntos.", "ok");
        } else {
          A.notificar("Caso " + id + " resuelto. La validación era tuya: acreditaste al reportante " + r.usuario + " (+5).", "ok");
        }
        admin();
      };
    });

    $app().querySelectorAll("[data-ver-admin]").forEach(function (b) {
      b.onclick = function () {
        const id = b.getAttribute("data-ver-admin");
        const r = A.REPORTES.find(function (x) { return x.id === id; });
        A.abrirModal({
          titulo: "Detalle B2G · " + A.esc(id),
          cuerpo:
            '<div class="detalle-b2g">' +
            '<div class="fila-dos">' +
            '<div class="campo"><label>Reportó</label><div class="valor"><b>' + A.esc(r.usuario) + "</b></div></div>" +
            "<div class='campo'><label>Estado</label><div class='valor'>" + A.chipEstado(r.estado) + "</div></div>" +
            "</div>" +
            '<div class="campo"><label>Barrio / zona</label><div class="valor">' + A.esc(r.barrio) + "</div></div>" +
            '<div class="fila-dos"><div class="campo"><label>Latitud</label><div class="valor coord">' + r.lat + "</div></div>" +
            '<div class="campo"><label>Longitud</label><div class="valor coord">' + r.lng + "</div></div></div>" +
            '<div class="campo"><label>Problemas</label><div class="valor">' +
            r.problemas.map(function (p) { return "• " + A.categoriaNombre(p.categoria) + " (“" + A.esc(p.descripcion) + "”)"; }).join("<br/>") +
            "</div></div>" +
            '<div class="campo"><label>Veredicto</label><div class="valor">Se envió a la cuadrilla de la zona. Tras resolver, el sistema acredita +5 puntos al reportante.</div></div>' +
            "</div>"
        });
      };
    });
  }

  /* ============================================================
     PANTALLA 5b · ADMIN MAPA DE CASOS (B2G — círculos clicables)
     ============================================================ */

  function popupB2G(r) {
    const probs = A.problemasDe(r);
    const sev = A.severidadMax(probs.map(function (p) { return p.severidad; }));
    return (
      '<div class="popup-b2g">' +
      '<div class="pb2g-titulo">' + A.esc(r.id) + " · " + A.chipSeveridad(sev) + " " + A.chipEstado(r.estado) + "</div>" +
      "<div class='pb2g-linea'><b>" + A.esc(A.etiquetaReporte(r)) + "</b></div>" +
      "<div class='pb2g-linea'>" + A.esc(r.barrio) + " · " + A.esc(r.direccion || "sin dirección") + "</div>" +
      "<div class='pb2g-linea coord'>" + Number(r.lat).toFixed(5) + ", " + Number(r.lng).toFixed(5) + "</div>" +
      "<div class='pb2g-linea'>" + A.esc(A.fechaCorta(r.fecha)) + "</div>" +
      (probs[0].descripcion ? "<div class='pb2g-prob'>" + A.esc(probs[0].descripcion) + "</div>" : "") +
      (probs.length > 1 ? "<div class='pb2g-prob'>· Multicaso (" + probs.length + " problemas)</div>" : "") +
      "<div class='pb2g-linea'>Reportó: <b>" + A.esc(r.usuario) + "</b></div>" +
      "</div>"
    );
  }

  function adminMapa() {
    if (!A.estado.auth || !A.usuario.admin) {
      admin();
      return;
    }
    const porColor = { critico: 0, moderado: 0, leve: 0, resuelto: 0 };
    A.REPORTES.forEach(function (r) {
      porColor[A.colorClave(r)] = (porColor[A.colorClave(r)] || 0) + 1;
    });

    $app().innerHTML =
      '<div class="fondo-admin">' +
      '<header class="admin-top">' +
      '<button class="btn-icono" id="btn-volver-mapa-admin" aria-label="Volver">' + A.Iconos.atras + "</button>" +
      '<div class="titulo-mapa"><strong>Mapa de casos · B2G</strong><span>' + A.REPORTES.length + " casos georreferenciados</span></div>" +
      '<button class="btn-icono" id="btn-salir-admin" aria-label="Cerrar sesión">' + A.Iconos.salir + "</button>" +
      "</header>" +
      '<div class="mapa-admin-leyenda">' +
      '<span class="pin-leyenda pin-critico"></span> Crítico (' + porColor.critico + ")" +
      '<span class="pin-leyenda pin-moderado"></span> Moderado (' + porColor.moderado + ")" +
      '<span class="pin-leyenda pin-leve"></span> Leve (' + porColor.leve + ")" +
      '<span class="pin-leyenda pin-resuelto"></span> Resuelto (' + porColor.resuelto + ")" +
      "</div>" +
      '<div class="mapa-admin-contenedor"><div id="mapa-admin" class="mapa"></div></div>' +
      '<div class="admin-nota" style="margin:0 auto;max-width:1100px;padding:10px 18px 26px">' + A.Iconos.datos + "<span><b>Vista B2G:</b> haz clic en cada círculo para ver el detalle completo del caso (id, categoría, severidad, estado, coordenadas, reportante).</span></div>" +
      "</div>";

    $app().querySelector("#btn-volver-mapa-admin").onclick = function () { A.hab("#/admin"); };
    $app().querySelector("#btn-salir-admin").onclick = function () {
      A.persistencia.salir();
      A.hab("#/login");
    };

    A.mapaModulo.iniciar("mapa-admin", {
      interactivo: true,
      popup: popupB2G,
      reintentar: function () { A.ver.adminMapa(); }
    });
  }

  /* ============================================================
     EXPORTACIÓN + CIERRE
     ============================================================ */
  A.ver = { landing: landing, login: login, dashboard: dashboard, cuenta: cuenta, mapa: mapa, admin: admin, adminMapa: adminMapa, detalleReporte: detalleReporte, abrirModal: function () {}, abrirMenu: function () {} };
})();