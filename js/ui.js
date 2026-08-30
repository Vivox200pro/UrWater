(function () {
  window.UrWater = window.UrWater || {};
  const A = window.UrWater;

  A.Iconos = {
    gota: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7s6 6.4 6 10.3a6 6 0 0 1-12 0C6 9.1 12 2.7 12 2.7Z"/></svg>',
    nozzzle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7s6 6.4 6 10.3a6 6 0 0 1-12 0C6 9.1 12 2.7 12 2.7Z"/><path d="M4.5 4.5 19.5 19.5"/></svg>',
    drenaje: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M6.5 10c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0M6.5 14.5c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0"/></svg>',
    calidad: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.2L6.3 17a2 2 0 0 0 1.8 2.8h7.8a2 2 0 0 0 1.8-2.8L14 8.2V3"/><path d="M8 14.5h8"/></svg>',
    plus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    flecha: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18 9 12l6-6"/></svg>',
    atras: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    descarga: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/></svg>',
    ubicacion: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    foto: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="8.5" cy="10" r="1.6"/><path d="m21 16-5-5-9 9"/></svg>',
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.5 14.2c-.3.8-1.5 1.5-2.3 1.6-.6.1-1.3.1-2-.1-3-.9-4.9-3.5-5-3.7-.2-.2-1.2-1.6-1.2-3s.8-2.1 1.1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.3.6.9 2 1 2.2.1.2.2.4 0 .6-.1.2-.2.3-.4.5l-.5.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.3 1.1 2.3 1.4 2.7 1.5.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 1.9.9 2.2 1.1.3.2.5.3.6.4 0 .1 0 .1-.1.4Z"/></svg>',
    ojo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>',
    historial: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    mapa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/></svg>',
    admin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h0a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5h0a1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v0a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/></svg>',
    trofeo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a2 2 0 0 0 2 4h2M17 5h3a2 2 0 0 1-2 4h-2M12 14v4M8 21h8"/></svg>',
    salir: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>',
    escudo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.5V11c0 4.4 3 8 7 10 4-2 7-5.6 7-10V5.5L12 3Z"/><path d="m9 12 2.2 2.2L15.5 9.5"/></svg>',
    usuario: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-3.8 4.2-6 8-6s6.8 2.2 8 6"/></svg>',
    editar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    campana: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    datos: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    borrar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    alerta: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    chevron: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    ext: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4 10 14M20 13v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    marcaPos: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    camara: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="8.5" cy="10" r="1.6"/><path d="m21 16-5-5-9 9"/></svg>',
    gps: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22"/></svg>',
    maso: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="11" height="14" rx="2"/><rect x="9" y="7" width="11" height="14" rx="2"/></svg>',
    mas: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
    login: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 22h5a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-5"/><path d="M11 16l-4-4 4-4"/><path d="M3 12h12"/></svg>'
  };

  A.categoriaIcono = function (id) {
    if (id === "fuga") return A.Iconos.gota;
    if (id === "desabastecimiento") return A.Iconos.nozzzle;
    if (id === "alcantarillado") return A.Iconos.drenaje;
    return A.Iconos.calidad;
  };

  A.categoriaEtiqueta = function (id) {
    const c = A.CATEGORIAS.find(function (x) { return x.id === id; });
    return c ? c.etiqueta : id;
  };

  A.severidadEtiqueta = function (id) {
    const s = A.SEVERIDADES.find(function (x) { return x.id === id; });
    return s ? s.etiqueta : id;
  };

  A.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  A.fechaCorta = function (iso) {
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    const opciones = { day: "2-digit", month: "short", year: "numeric" };
    const hora = d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    return d.toLocaleDateString("es-ES", opciones) + " · " + hora;
  };

  A.chipEstado = function (estado) {
    const e = A.ESTADOS[estado];
    return '<span class="chip ' + (e ? e.chip : "chip-revision") + '">' + (e ? e.etiqueta : estado) + "</span>";
  };

  A.chipSeveridad = function (sev) {
    const map = { critico: "chip-critico", moderado: "chip-moderado", leve: "chip-leve" };
    return '<span class="chip ' + (map[sev] || "chip-leve") + '">' + A.severidadEtiqueta(sev) + "</span>";
  };

  // -------- Toast --------
  A.notificar = function (mensaje, tipo) {
    const root = document.getElementById("toast-root");
    const t = document.createElement("div");
    t.className = "toast " + (tipo || "info");
    const ico = tipo === "ok" ? A.Iconos.escudo : A.Iconos.gota;
    t.innerHTML = ico + "<span>" + A.esc(mensaje) + "</span>";
    root.appendChild(t);
    setTimeout(function () {
      t.style.transition = "opacity .4s";
      t.style.opacity = "0";
      setTimeout(function () { t.remove(); }, 450);
    }, 3200);
  };

// -------- Modal genérico --------
  A.abrirModal = function (opciones) {
    cerrarModal();
    const fondo = document.createElement("div");
    fondo.className = "modal-fondo";
    let html =
      '<div class="modal-caja" role="dialog" aria-modal="true">' +
      '<div class="modal-titulo">' + A.esc(opciones.titulo || "") +
      '<button class="modal-x" aria-label="Cerrar">' + A.Iconos.ext + "</button></div>" +
      '<div class="modal-cuerpo"></div>';
    if (opciones.botones) {
      html += '<div class="modal-pies">' +
        (opciones.botones.cancelar
          ? '<button class="btn btn-secundario" id="modal-cancelar">' + A.esc(opciones.botones.cancelar) + "</button>"
          : "") +
        '<button class="btn btn-primario" id="modal-ok">' + A.esc(opciones.botones.ok || "Aceptar") + "</button></div>";
    }
    html += "</div>";
    fondo.innerHTML = html;
    const cuerpo = fondo.querySelector(".modal-cuerpo");
    if (typeof opciones.cuerpo === "string") cuerpo.innerHTML = opciones.cuerpo;
    else if (typeof opciones.cuerpo === "function") cuerpo.appendChild(opciones.cuerpo());
    const x = fondo.querySelector(".modal-x");
    const cerrar = function () {
      fondo.classList.remove("abierto");
      setTimeout(function () { fondo.remove(); }, 260);
      if (opciones.alCerrar) opciones.alCerrar();
    };
    x.onclick = cerrar;
    fondo.addEventListener("click", function (e) { if (e.target === fondo) cerrar(); });
    const ok = fondo.querySelector("#modal-ok");
    if (ok) ok.onclick = function () { if (opciones.alConfirmar) opciones.alConfirmar(fondo, { ok: ok }); };
    const cancelar = fondo.querySelector("#modal-cancelar");
    if (cancelar) cancelar.onclick = cerrar;
    document.getElementById("modal-root").appendChild(fondo);
    requestAnimationFrame(function () { fondo.classList.add("abierto"); });
    if (typeof opciones.alAbrir === "function") opciones.alAbrir(fondo);
    return cerrar;
  };

  function cerrarModal() {
    const actual = document.querySelector(".modal-fondo");
    if (actual) actual.remove();
  }
  A.cerrarModal = cerrarModal;

  // -------- Menú lateral --------
  A.abrirMenu = function (items) {
    const viejos = document.querySelector(".mascara");
    if (viejos) viejos.remove();

    const mascara = document.createElement("div");
    mascara.className = "mascara";
    const drawer = document.createElement("aside");
    drawer.className = "drawer";
    drawer.setAttribute("aria-label", "Menú principal");

    const cab = document.createElement("div");
    cab.className = "drawer-cab";
    cab.innerHTML =
      '<img src="icons/icon.svg" alt="UrWater"/>' +
      "<div><div class='nombre'>" + A.esc(A.usuario.nombre) + "</div>" +
      "<div class='correo'>" + A.esc(A.usuario.telefono) + "</div></div>";
    drawer.appendChild(cab);

    const modo = document.createElement("div");
    modo.className = "drawer-modo";
    const esAdmin = !!A.usuario.admin;
    modo.innerHTML =
      '<div class="modo-titulo">Modo de vista</div>' +
      '<div class="modo-switch">' +
      '<button type="button" class="modo-btn' + (esAdmin ? "" : " activo") + '" data-modo="ciudadano">' + A.Iconos.usuario + "<span>Ciudadano</span></button>" +
      '<button type="button" class="modo-btn' + (esAdmin ? " activo" : "") + '" data-modo="admin">' + A.Iconos.escudo + "<span>Administrador</span></button>" +
      "</div>";
    drawer.appendChild(modo);
    modo.querySelectorAll("[data-modo]").forEach(function (b) {
      b.onclick = function () {
        const modoSel = b.getAttribute("data-modo");
        if (modoSel === "admin" && !A.usuario.admin) {
          cerrarMenu();
          A.persistencia.admin();
          A.notificar("Modo Administrador activado (demo de prueba).", "ok");
          A.hab("#/admin");
        } else if (modoSel === "ciudadano" && A.usuario.admin) {
          cerrarMenu();
          A.usuario.admin = false;
          if (A.persistencia.guardar) A.persistencia.guardar();
          A.notificar("Volviste al modo Ciudadano.", "ok");
          A.hab("#/dashboard");
        }
      };
    });

    const nav = document.createElement("div");
    nav.className = "drawer-nav";
    items.forEach(function (grupo, gi) {
      if (gi > 0) {
        const sep = document.createElement("div");
        sep.className = "drawer-titulo";
        sep.textContent = grupo.titulo || "";
        nav.appendChild(sep);
      } else {
        const sep = document.createElement("div");
        sep.className = "drawer-titulo";
        sep.textContent = grupo.titulo || "";
        nav.appendChild(sep);
      }
      (grupo.items || []).forEach(function (it) {
        const b = document.createElement("button");
        b.className = "drawer-item" + (it.riesgo ? " riesgo" : "");
        b.innerHTML = '<span class="d-ico">' + (A.Iconos[it.icono] || A.Iconos.gota) + "</span>" + A.esc(it.etiqueta);
        b.onclick = function () {
          cerrarMenu();
          if (it.alClick) it.alClick();
        };
        nav.appendChild(b);
      });
    });
    drawer.appendChild(nav);

    const cerrarMenu = function () {
      mascara.classList.remove("activa");
      drawer.classList.remove("abierto");
      setTimeout(function () {
        mascara.remove(); drawer.remove();
      }, 300);
    };

    mascara.onclick = cerrarMenu;
    document.body.appendChild(mascara);
    document.body.appendChild(drawer);
    requestAnimationFrame(function () {
      mascara.classList.add("activa");
      drawer.classList.add("abierto");
    });
  };

  // -------- Cerrar menú si hay uno abierto --------
  A.cerrarMenu = function () {
    const m = document.querySelector(".mascara");
    const d = document.querySelector(".drawer");
    if (m || d) {
      if (m) m.remove();
      if (d) d.remove();
    }
  };

  // -------- Cancelar eventos táctiles en el mapa --------
  A.hab = function (hash) {
    location.hash = hash;
  };
})();