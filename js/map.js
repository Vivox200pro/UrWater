(function () {
  window.UrWater = window.UrWater || {};
  const A = window.UrWater;

  /* El mapa de ciudadano y el de administrador comparten EL MISMO motor de
     marcadores (círculos geométricos). La única diferencia es la interactividad:
     - Ciudadano: marcadores NO interactivos (sin hover, tooltip ni popup).
     - Admin:     marcadores interactivos con popup de detalle del caso. */
  let mapa = null;
  let grupoCasos = null;
  let suscrito = false;
  let estadoActual = { interactivo: false, popup: null };

  /* Radio en píxeles por categoría visual (idéntico en ambas vistas). */
  const RADIOS_CASOS = { critico: 16, moderado: 14, leve: 12, resuelto: 13 };

  function opcionesMarcador(r) {
    const clave = A.colorClave(r);
    return {
      radius: RADIOS_CASOS[clave] || 12,
      color: "#ffffff",
      weight: 2,
      fillColor: A.colorCircular(r),
      fillOpacity: 0.6,
      interactive: estadoActual.interactivo
    };
  }

  function repintar() {
    if (!mapa || !grupoCasos) return;
    grupoCasos.clearLayers();
    (A.REPORTES || []).forEach(function (r) {
      const m = L.circleMarker([r.lat, r.lng], opcionesMarcador(r));
      if (estadoActual.interactivo && typeof estadoActual.popup === "function") {
        m.bindPopup(estadoActual.popup(r));
      }
      m.addTo(grupoCasos);
    });
  }

  function conectarResize() {
    if (resizeConectado) return;
    resizeConectado = true;
    window.addEventListener("resize", function () {
      if (!mapa) return;
      setTimeout(function () {
        mapa.invalidateSize();
      }, 160);
    });
  }

  /* Ambas vistas se repintan solas cuando cambian los datos. */
  function conectarSincronizacion() {
    if (suscrito) return;
    suscrito = true;
    if (A.eventos && typeof A.eventos.on === "function") {
      A.eventos.on(function (tipo) {
        if (tipo === "reportes:cambio") repintar();
      });
    }
  }

  let resizeConectado = false;

  A.mapaModulo = {
    listo: function () { return !!mapa; },

    iniciar: function (contId, opciones) {
      opciones = opciones || {};
      if (mapa) { mapa.remove(); mapa = null; grupoCasos = null; }
      const cont = document.getElementById(contId);
      if (typeof L === "undefined") {
        cont.innerHTML =
          '<div class="mapa-fallback">' + A.Iconos.mapa +
          "<h3>Mapa no disponible</h3><p>Sin conexión al CDN de Leaflet. Revisa tu conexión e intenta de nuevo.</p>" +
          '<button class="btn btn-primario" id="reintentar-mapa" style="margin-top:12px">Reintentar</button></div>';
        const b = cont.querySelector("#reintentar-mapa");
        if (b && typeof opciones.reintentar === "function") {
          b.onclick = opciones.reintentar;
        } else if (b && A.ver && A.ver.mapa) {
          b.onclick = function () { A.ver.mapa(); };
        }
        return null;
      }

      estadoActual.interactivo = !!opciones.interactivo;
      estadoActual.popup = opciones.popup || null;

      mapa = L.map(cont, {
        center: [A.CENTRO.lat, A.CENTRO.lng],
        zoom: A.CENTRO.zoom,
        zoomControl: false,
        attributionControl: true
      });
      /* El control de zoom se mueve abajo a la derecha para no chocar con la
         cabecera flotante (botones menú / perfil) en la zona superior. */
      L.control.zoom({ position: "bottomright" }).addTo(mapa);

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(mapa);

      grupoCasos = L.layerGroup().addTo(mapa);

      mapa.on("load", repintar);

      const estabilizar = function () {
        if (!mapa) return;
        mapa.invalidateSize();
        repintar();
      };
      mapa.whenReady(function () { setTimeout(estabilizar, 60); });
      requestAnimationFrame(function () { setTimeout(estabilizar, 180); });

      conectarResize();
      conectarSincronizacion();

      if (opciones.alIniciar) opciones.alIniciar(mapa);
      return mapa;
    },

    pintar: repintar,

    forzarRedimension: function () {
      if (!mapa) return;
      setTimeout(function () {
        mapa.invalidateSize();
        repintar();
      }, 80);
    },

    agregarReporte: function (r) {
      A.REPORTES.unshift(r);
      if (mapa) repintar();
    },

    centrar: function (lat, lng, zoom) {
      if (!mapa) return;
      mapa.setView([lat, lng], zoom || mapa.getZoom());
    }
  };
})();