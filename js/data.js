(function () {
  window.UrWater = window.UrWater || {};
  const A = window.UrWater;

  A.CATEGORIAS = [
    { id: "fuga", etiqueta: "Fuga de agua" },
    { id: "desabastecimiento", etiqueta: "Desabastecimiento" },
    { id: "alcantarillado", etiqueta: "Alcantarillado" },
    { id: "calidad", etiqueta: "Calidad del agua" }
  ];

  A.SEVERIDADES = [
    { id: "critico", etiqueta: "Crítico", color: "#dc2626" },
    { id: "moderado", etiqueta: "Moderado", color: "#f59e0b" },
    { id: "leve", etiqueta: "Leve", color: "#16a34a" }
  ];

  A.ESTADOS = {
    en_revision: { etiqueta: "En revisión", chip: "chip-revision" },
    en_atencion: { etiqueta: "En atención", chip: "chip-atencion" },
    enviado: { etiqueta: "Enviado", chip: "chip-revision" },
    validado: { etiqueta: "Validado", chip: "chip-atencion" },
    resuelto: { etiqueta: "Resuelto", chip: "chip-resuelto" }
  };

  A.CENTRO = { lat: -19.0333, lng: -65.2627, zoom: 14 };

  /* ============================================================
     BARRIOS DE SUCRE (centroides aproximados, en grados).
     Se usan para dispersar los casos de prueba por barrio y lograr
     una distribución geográfica realista (no amontonada).
     ============================================================ */
  A.BARRIOS_CENTRO = [
    { barrio: "Centro", lat: -19.0478, lng: -65.2597 },
    { barrio: "Recoleta", lat: -19.0397, lng: -65.2587 },
    { barrio: "San Basilio", lat: -19.0529, lng: -65.2507 },
    { barrio: "San Martín", lat: -19.0583, lng: -65.2437 },
    { barrio: "Parque Bolívar", lat: -19.0504, lng: -65.2627 },
    { barrio: "La Florida", lat: -19.0699, lng: -65.2497 },
    { barrio: "Zona Norte", lat: -19.0246, lng: -65.2727 },
    { barrio: "Hospital Militar", lat: -19.0279, lng: -65.2527 },
    { barrio: "Cementerio General", lat: -19.0337, lng: -65.2697 },
    { barrio: "Simón Bolívar", lat: -19.0237, lng: -65.2587 },
    { barrio: "Villa Olimpica", lat: -19.0077, lng: -65.2457 },
    { barrio: "Santa Bárbara", lat: -19.0367, lng: -65.2827 },
    { barrio: "Mercado Central", lat: -19.0455, lng: -65.2577 }
  ];

  A.BARRIOS = A.BARRIOS_CENTRO.map(function (b) { return b.barrio; });

  /* ============================================================
     BUS DE EVENTOS (sincronización global de datos).
     Cualquier mutación de A.REPORTES emite "reportes:cambio"
     y todos los mapas/vistas suscritas se repintan al instante.
     ============================================================ */
  A.eventos = (function () {
    const oyentes = [];
    return {
      on: function (fn) {
        if (typeof fn === "function" && oyentes.indexOf(fn) === -1) oyentes.push(fn);
      },
      off: function (fn) {
        const i = oyentes.indexOf(fn);
        if (i > -1) oyentes.splice(i, 1);
      },
      emitir: function (tipo, datos) {
        oyentes.slice().forEach(function (fn) {
          try { fn(tipo, datos); } catch (e) {}
        });
      }
    };
  })();

  /* ============================================================
     SEMILLA · Datos de prueba realistas (>= 8-10 casos).
     Combinación de casos curados a mano (12) + generados
     determinísticamente (18) → 30 reportes distribuidos por barrio.
     ============================================================ */
  function mulberry32(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const NOMBRES = [
    "María Z. Ferrufino", "Luis Andrade", "Rosa Camacho", "Pedro Navaez", "Ana Gutiérrez",
    "Oscar Villca", "Karla Ortega", "Jorge Montaño", "Lucía Rojas", "Fernando Mejía",
    "Carlos Meneses", "Sofía Beltrán"
  ];

  const CALLES = [
    "Calle Calvo", "Calle Junín", "Calle Bolívar", "Plaza 25 de Mayo", "Calle Dalence",
    "Av. Aniceto Arce", "Av. del Maestro", "Av. Las Américas", "Calle San Alberto", "Av. Ladislao Cabrera",
    "Calle Bustillos", "Av. Hernando Siles", "Calle España", "Calle Loaiza", "Av. Venezuela",
    "Calle Ravelo", "Av. Japón", "Calle Avaroa", "Av. Villazón", "Calle Oruro",
    "Av. Ostria Gutiérrez", "Calle Colón", "Av. Pando", "Calle Grau"
  ];

  const DESC = {
    fuga: [
      "Fuga de agua potable visible en la vía pública, el agua corre sobre la vereda.",
      "Rotura de tubería bajo la vereda con humedad constante y presión baja.",
      "Goteo permanente en la caja de la llave de paso frente al domicilio."
    ],
    desabastecimiento: [
      "Sin servicio de agua potable en el sector desde hace más de 6 horas.",
      "Desabastecimiento prolongado; los tanques domiciliarios están por agotarse.",
      "Corte del servicio sin aviso previo; el sector quedó sin presión de agua."
    ],
    alcantarillado: [
      "Rejilla de alcantarillado tapada con desborde de aguas servidas en la calzada.",
      "Colapso de alcantarilla con mal olor y acumulación de agua en la vía.",
      "Sifón de la red de alcantarillado colapsado; el agua alcanza la calzada."
    ],
    calidad: [
      "Agua con turbidez y color amarillento perceptible desde esta mañana.",
      "Olor y sabor inusual en el agua; se requiere muestreo en la zona.",
      "Presencia de partículas y sedimentos al abrir la llave del domicilio."
    ]
  };

  const CATS = ["fuga", "fuga", "fuga", "desabastecimiento", "desabastecimiento", "alcantarillado", "alcantarillado", "calidad", "calidad"];

  const RUIDA_ESTADOS = {
    leve: [
      ["enviado", 0.25], ["validado", 0.2], ["en_revision", 0.1], ["en_atencion", 0.1], ["resuelto", 0.35]
    ],
    moderado: [
      ["en_revision", 0.3], ["en_atencion", 0.25], ["validado", 0.2], ["enviado", 0.15], ["resuelto", 0.1]
    ],
    critico: [
      ["en_atencion", 0.55], ["en_revision", 0.25], ["validado", 0.15], ["enviado", 0.05]
    ]
  };

  /* Casos curados a mano: coordenadas exactas repartidas en distintos barrios. */
  const CURADOS = [
    {
      barrio: "Centro", lat: -19.0470, lng: -65.2588,
      categoria: "fuga", severidad: "critico", estado: "en_atencion",
      descripcion: "Rotura de tubería matriz con chorro visible en la avenida principal; el agua alcanza la calzada.",
      usuario: "María Z. Ferrufino", direccion: "Av. Hernando Siles Nº 240"
    },
    {
      barrio: "Recoleta", lat: -19.0402, lng: -65.2601,
      categoria: "desabastecimiento", severidad: "moderado", estado: "en_revision",
      descripcion: "Sin presión de agua en las viviendas altas del sector desde la mañana.",
      usuario: "Luis Andrade", direccion: "Calle Junín Nº 318"
    },
    {
      barrio: "San Basilio", lat: -19.0533, lng: -65.2505,
      categoria: "alcantarillado", severidad: "critico", estado: "enviado",
      descripcion: "Colapso del sifón de alcantarillado con desborde de aguas servidas en la esquina.",
      usuario: "Carlos Meneses", direccion: "Calle San Alberto Nº 156"
    },
    {
      barrio: "Parque Bolívar", lat: -19.0501, lng: -65.2622,
      categoria: "calidad", severidad: "leve", estado: "validado",
      descripcion: "Turbidez y color amarillento en el agua desde esta mañana.",
      usuario: "Rosa Camacho", direccion: "Calle Calvo esq. Plaza 25 de Mayo"
    },
    {
      barrio: "La Florida", lat: -19.0703, lng: -65.2495,
      categoria: "fuga", severidad: "leve", estado: "resuelto",
      descripcion: "Goteo permanente en la caja de la llave de paso; reparado por la cuadrilla de ELAPAS.",
      usuario: "Pedro Navaez", direccion: "Av. Villazón Nº 489"
    },
    {
      barrio: "Zona Norte", lat: -19.0247, lng: -65.2722,
      categoria: "desabastecimiento", severidad: "moderado", estado: "en_atencion",
      descripcion: "Corte del servicio sin aviso previo; los reservorios del barrio están por agotarse.",
      usuario: "Carlos Meneses", direccion: "Av. Alejandro del Carpio Nº 112"
    },
    {
      barrio: "Mercado Central", lat: -19.0456, lng: -65.2569,
      categoria: "alcantarillado", severidad: "leve", estado: "resuelto",
      descripcion: "Rejilla obstruida con acumulación de agua; despejada por mantenimiento municipal.",
      usuario: "Ana Gutiérrez", direccion: "Calle Colón Nº 77"
    },
    {
      barrio: "Villa Olimpica", lat: -19.0081, lng: -65.2455,
      categoria: "calidad", severidad: "moderado", estado: "enviado",
      descripcion: "Olor y sabor inusual en el agua; se solicita muestreo en el sector.",
      usuario: "Fernando Mejía", direccion: "Av. Costanera Nº 1330"
    },
    {
      barrio: "Cementerio General", lat: -19.0341, lng: -65.2703,
      categoria: "fuga", severidad: "leve", estado: "en_revision",
      descripcion: "Humedad constante en la vía pública frente a la puerta principal.",
      usuario: "Karla Ortega", direccion: "Calle Avaroa Nº 604"
    },
    {
      barrio: "Simón Bolívar", lat: -19.0234, lng: -65.2586,
      categoria: "alcantarillado", severidad: "moderado", estado: "validado",
      descripcion: "Mal olor y acumulación de agua en la rejilla de la esquina del colegio.",
      usuario: "Oscar Villca", direccion: "Av. Ostria Gutiérrez Nº 350"
    },
    {
      barrio: "Santa Bárbara", lat: -19.0369, lng: -65.2827,
      categoria: "fuga", severidad: "moderado", estado: "enviado",
      descripcion: "Fuga en la conexión domiciliaria con presión baja en todo el tramo.",
      usuario: "Lucía Rojas", direccion: "Calle Grau Nº 922"
    },
    {
      barrio: "San Martín", lat: -19.0586, lng: -65.2439,
      categoria: "desabastecimiento", severidad: "leve", estado: "resuelto",
      descripcion: "Desabastecimiento puntual tras reparación; servicio restablecido.",
      usuario: "Jorge Montaño", direccion: "Av. Las Américas Nº 508"
    }
  ];

  const SEV_POND = [["leve", 0.5], ["moderado", 0.3], ["critico", 0.2]];

  function construirSemilla() {
    const rnd = mulberry32(20260830);
    const F_BASE = Date.UTC(2026, 7, 28, 10, 0, 0);
    const lista = [];

    CURADOS.forEach(function (c, i) {
      lista.push({
        id: "UW-2026-" + (1001 + i),
        categoria: c.categoria,
        severidad: c.severidad,
        estado: c.estado,
        barrio: c.barrio,
        direccion: c.direccion,
        descripcion: c.descripcion,
        lat: c.lat,
        lng: c.lng,
        usuario: c.usuario,
        fecha: new Date(F_BASE - (i * 9 + 2) * 3600 * 1000).toISOString()
      });
    });

    function escogerPonderado(listaP) {
      const u = rnd();
      let acc = 0;
      for (let i = 0; i < listaP.length; i++) {
        acc += listaP[i][1];
        if (u < acc) return listaP[i][0];
      }
      return listaP[listaP.length - 1][0];
    }

    for (let i = 0; i < 18; i++) {
      const b = A.BARRIOS_CENTRO[Math.floor(rnd() * A.BARRIOS_CENTRO.length)];
      const lat = Number((b.lat + (rnd() * 2 - 1) * 0.0045).toFixed(6));
      const lng = Number((b.lng + (rnd() * 2 - 1) * 0.0045).toFixed(6));
      const severidad = escogerPonderado(SEV_POND);
      const categoria = CATS[Math.floor(rnd() * CATS.length)];
      const estado = escogerPonderado(RUIDA_ESTADOS[severidad]);

      lista.push({
        id: "UW-2026-" + (1013 + i),
        categoria: categoria,
        severidad: severidad,
        estado: estado,
        barrio: b.barrio,
        direccion: CALLES[Math.floor(rnd() * CALLES.length)] + " Nº " + (100 + Math.floor(rnd() * 900)),
        descripcion: DESC[categoria][Math.floor(rnd() * DESC[categoria].length)],
        lat: lat,
        lng: lng,
        usuario: NOMBRES[Math.floor(rnd() * NOMBRES.length)],
        fecha: new Date(F_BASE - (600 + i * 21 + Math.floor(rnd() * 300)) * 3600 * 1000).toISOString()
      });
    }

    return lista;
  }

  const CLAVE_AUTH = "urwater_auth";
  const CLAVE_PERFIL = "urwater_perfil";
  const CLAVE_REPORTES = "urwater_reportes_v3";

  A.REPORTES = construirSemilla();

  A.usuario = {
    nombreBase: "Carlos Meneses",
    nombre: "Carlos Meneses",
    telefono: "+591 700 12345",
    admin: false
  };

  A.estado = {
    auth: false,
    puntos: 15,
    abrirReporte: false,
    tareaPendiente: null
  };

  let perfil = { nombre: null, cambiosNombre: 2 };

  A.persistencia = {
    cargar: function () {
      try {
        const g = JSON.parse(localStorage.getItem(CLAVE_AUTH) || "null");
        if (g && g.auth) A.estado.auth = true;
        if (g && typeof g.puntos === "number") A.estado.puntos = g.puntos;
        if (g && g.admin) A.usuario.admin = true;
      } catch (e) {}
      try {
        const p = JSON.parse(localStorage.getItem(CLAVE_PERFIL) || "null");
        if (p) {
          perfil = { nombre: p.nombre || null, cambiosNombre: typeof p.cambiosNombre === "number" ? p.cambiosNombre : 2 };
          if (perfil.nombre && perfil.nombre.trim()) A.usuario.nombre = perfil.nombre;
        }
      } catch (e) {}
      try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_REPORTES) || "null");
        if (guardados && Array.isArray(guardados) && guardados.length) A.REPORTES = guardados;
      } catch (e) {}
    },
    guardar: function () {
      try {
        localStorage.setItem(CLAVE_AUTH, JSON.stringify({ auth: A.estado.auth, puntos: A.estado.puntos, admin: A.usuario.admin }));
        localStorage.setItem(CLAVE_PERFIL, JSON.stringify({ nombre: A.usuario.nombre, cambiosNombre: perfil.cambiosNombre }));
      } catch (e) {}
    },
    guardarReportes: function () {
      try {
        localStorage.setItem(CLAVE_REPORTES, JSON.stringify(A.REPORTES));
      } catch (e) {}
    },
    ingresar: function () {
      A.estado.auth = true;
      this.guardar();
    },
    admin: function () {
      A.estado.auth = true;
      A.usuario.admin = true;
      this.guardar();
      A.eventos.emitir("modo:cambio", { modo: "admin" });
    },
    nuevoReporte: function (reporte) {
      A.REPORTES.unshift(reporte);
      this.guardarReportes();
      A.eventos.emitir("reportes:cambio", { tipo: "nuevo", reporte: reporte });
      return { ok: true, reporte: reporte };
    },
    editarReporte: function (id, datos) {
      const i = A.REPORTES.findIndex(function (r) { return r.id === id; });
      if (i === -1) return { ok: false, motivo: "El reporte ya no existe." };
      A.REPORTES[i] = datos;
      this.guardarReportes();
      A.eventos.emitir("reportes:cambio", { tipo: "editar", id: id });
      return { ok: true, reporte: A.REPORTES[i] };
    },
    cambiarEstado: function (id, estado) {
      const r = A.REPORTES.find(function (x) { return x.id === id; });
      if (!r) return { ok: false, motivo: "El reporte ya no existe." };
      r.estado = estado;
      this.guardarReportes();
      A.eventos.emitir("reportes:cambio", { tipo: "estado", id: id, estado: estado });
      return { ok: true, reporte: r };
    },
    salir: function () {
      A.estado.auth = false;
      A.usuario.admin = false;
      A.estado.puntos = 0;
      A.estado.tareaPendiente = null;
      A.estado.abrirReporte = false;
      try {
        localStorage.removeItem(CLAVE_AUTH);
        localStorage.removeItem(CLAVE_PERFIL);
      } catch (e) {}
    },
    sumarPuntos: function (n) {
      A.estado.puntos += n;
      this.guardar();
      A.eventos.emitir("puntos:cambio", { puntos: A.estado.puntos });
    },
    reiniciarPuntos: function () {
      A.estado.puntos = 0;
      this.guardar();
    },
    cambiosDisponibles: function () {
      return perfil.cambiosNombre;
    },
    actualizarNombre: function (nuevo) {
      const limpio = String(nuevo || "").trim();
      if (limpio.length < 3) return { ok: false, motivo: "El nombre debe tener al menos 3 caracteres." };
      if (perfil.cambiosNombre <= 0) return { ok: false, motivo: "Agotaste tus cambios de nombre disponibles." };
      A.usuario.nombre = limpio;
      perfil.cambiosNombre -= 1;
      this.guardar();
      return { ok: true, quedan: perfil.cambiosNombre };
    }
  };

  /* ============================================================
     COLORES DE LOS CÍRCULOS EN EL MAPA
     Rojo = crítico · Amarillo = moderado · Verde = resuelto ·
     Celeste = leve (paleta del producto)
     ============================================================ */
  A.ordenColores = {
    critico: "#dc2626",
    moderado: "#f59e0b",
    leve: "#38bdf8",
    resuelto: "#16a34a"
  };

  A.colorClave = function (r) {
    if (r && r.estado === "resuelto") return "resuelto";
    const sev = A.severidadMax(A.problemasDe(r).map(function (p) { return p.severidad; }));
    return sev || "leve";
  };

  A.colorCircular = function (r) {
    return A.ordenColores[A.colorClave(r)] || "#38bdf8";
  };

  A.rgba = function (hex, alpha) {
    const limpio = String(hex || "").replace("#", "");
    const n = parseInt(limpio, 16);
    if (isNaN(n) || limpio.length !== 6) return "rgba(56,189,248," + alpha + ")";
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  };

  A.colorSeveridad = function (sev) {
    const s = A.SEVERIDADES.find(function (x) { return x.id === sev; });
    return s ? s.color : "#16a34a";
  };

  A.problemasDe = function (r) {
    if (r.problemas && r.problemas.length) return r.problemas;
    return [{ categoria: r.categoria, severidad: r.severidad, descripcion: r.descripcion }];
  };

  A.severidadMax = function (lista) {
    const orden = { critico: 3, moderado: 2, leve: 1 };
    let max = "leve";
    (lista || []).forEach(function (s) {
      if ((orden[s] || 0) > (orden[max] || 0)) max = s;
    });
    return max;
  };

  A.etiquetaReporte = function (r) {
    const probs = A.problemasDe(r);
    if (probs.length > 1) return "Multicaso · " + probs.length + " problemas";
    return A.categoriaEtiqueta(probs[0].categoria);
  };

  A.categoriaEtiqueta = function (id) {
    if (id === "multicaso") return "Multicaso";
    return A.categoriaNombre(id);
  };

  A.categoriaNombre = function (id) {
    if (id === "multicaso") return "Multicaso";
    const c = A.CATEGORIAS.find(function (x) { return x.id === id; });
    return c ? c.etiqueta : id;
  };

  A.severidadEtiqueta = function (id) {
    const s = A.SEVERIDADES.find(function (x) { return x.id === id; });
    return s ? s.etiqueta : id;
  };

  A.generarId = function () {
    let max = 1000;
    A.REPORTES.forEach(function (r) {
      const m = String(r.id || "").match(/(\d+)\s*$/);
      const n = m ? parseInt(m[1], 10) : 0;
      if (n > max) max = n;
    });
    return "UW-2026-" + (max + 1);
  };

  A.persistencia.cargar();
  A.eventos.emitir("reportes:cambio", { tipo: "inicial" });
})();