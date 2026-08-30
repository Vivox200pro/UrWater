(function () {
  window.UrWater = window.UrWater || {};
  const A = window.UrWater;

  const rutas = {
    "/": A.ver.landing,
    "/login": A.ver.login,
    "/dashboard": A.ver.dashboard,
    "/cuenta": A.ver.cuenta,
    "/mapa": A.ver.mapa,
    "/admin": A.ver.admin,
    "/admin-mapa": A.ver.adminMapa
  };

  function requiereSesion(h) {
    return h === "/dashboard" || h === "/cuenta";
  }

  function navegar() {
    const h = (location.hash || "#/").replace(/^#/, "") || "/";
    const fn = rutas[h] || rutas["/"];

    A.cerrarMenu();
    A.cerrarModal();

    if (requiereSesion(h) && !A.estado.auth) {
      location.hash = "#/login";
      return;
    }
    if (h === "/admin" && !A.estado.auth) {
      fn();
      return;
    }

    document.getElementById("app").innerHTML = "";
    window.scrollTo(0, 0);
    fn();
  }

  function iniciar() {
    window.addEventListener("hashchange", navegar);
    if (!location.hash) {
      try { history.replaceState(null, "", "#/"); }
      catch (e) { location.hash = "#/"; }
    }
    navegar();
  }

  function registrarSW() {
    if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  A.instalacion = {
    pendiente: null,
    prompt: function (mensaje) {
      const p = A.instalacion.pendiente;
      if (p) {
        p.prompt();
        p.userChoice.then(() => { A.instalacion.pendiente = null; }).catch(() => {});
      } else {
        A.notificar(mensaje || "En tu navegador: Menú → Instalar la aplicación / Agregar a pantalla de inicio.", "info");
      }
    }
  };

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    A.instalacion.pendiente = e;
  });

  document.addEventListener("DOMContentLoaded", () => {
    registrarSW();
    iniciar();
  });
})();