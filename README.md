# UrWater · MVP (Prototipo) · v5

Plataforma Ciudadana de Gestión, Monitoreo e Inteligencia de Datos Hídricos para la ciudad de **Sucre, Bolivia**. Prototipo funcional (PWA) en **HTML + CSS + JS puro** (sin frameworks), con **Leaflet.js** para el mapa.

> **v5** unifica el renderizado del mapa: la **vista ciudadana y la vista B2G usan exactamente los mismos círculos geométricos** (rojo = crítico, amarillo = moderado, celeste = leve, verde = resuelto, `opacity: 0.6`, con fusión de intersecciones vía `mix-blend-mode: multiply`). La **única diferencia es la interactividad**: en el mapa del ciudadano los marcadores están **desactivados** (sin hover, sin tooltip, sin popup ni menú), y solo en el perfil Administrador se activan los **popups con el detalle del caso**. Incluye además una **revisión integral de CSS** (jerarquía `z-index` consolidada, `overflow-wrap`/`text-overflow` para evitar desbordes, y control de zoom reubicado abajo a la derecha para no chocar con la cabecera), sincronización total de datos vía estado global en `localStorage` + bus de eventos, **semilla realista de 30 reportes** dispersa por barrios de Sucre y el **toggle "Modo de vista"** (Ciudadano ⇄ Administrador) en el menú lateral.

## Estructura

```
awasucre/
├── index.html        → SPA (carga scripts en orden y deja el contenedor #app)
├── manifest.webmanifest → metadatos de instalación PWA
├── sw.js             → Service Worker (caché offline, v4)
├── icons/icon.svg    → icono de la app
├── css/styles.css    → sistema de diseño completo (paleta celeste/azul/gris/plomo)
└── js/
    ├── data.js       → semilla de 30 casos realista (12 curados + 18 generados) + estado global + bus de eventos
    ├── ui.js         → utilidades: iconos SVG, toasts, modales con acciones, menú (drawer) + toggle de modo
    ├── map.js        → motor único de círculos (opacity 0.6 + multiply); la interactividad la controla la vista
    ├── views.js      → 7 pantallas + modal de reporte (landing, login, dashboard, cuenta, mapa, admin, admin-mapa)
    └── app.js        → router por hash + guard de sesión + Service Worker + instalación
```

## Rutas (SPA con hash)

| Ruta          | Pantalla                                                                 |
|---------------|--------------------------------------------------------------------------|
| `#/`          | Landing con hero y CTA "Reportar un Problema"                            |
| `#/login`     | Login por WhatsApp OTP simulado (código **258036**) + términos formales  |
| `#/dashboard` | Dashboard ciudadano (puntos, canjes, historial, multicaso)               |
| `#/cuenta`    | Mi cuenta: nombre (2 cambios), preferencias, datos y privacidad          |
| `#/mapa`      | Mapa público con **círculos por severidad** (sin popups) + formulario de reporte |
| `#/admin`     | Panel administrativo B2G (ELAPAS): validar → resolver → acreditar puntos |
| `#/admin-mapa`| **Mapa de casos B2G**: los mismos círculos, esta vez clicables con popups |

## Clave del mapa: colores de los círculos

- **Rojo** `#dc2626` → Crítico · **Amarillo** `#f59e0b` → Moderado · **Celeste** `#38bdf8` → Leve · **Verde** `#16a34a` → Resuelto.
- Todos los círculos se dibujan con `opacity: 0.6` y las intersecciones se funden con `mix-blend-mode: multiply` → al alejarse los casos se fusionan en zonas de calor o densidad, y al acercarse se separan sin saturar la pantalla.
- **Los dos mapas se dibujan con el mismo motor.** En la vista ciudadana los círculos no son interactivos (sin hover/tooltip/popup); el detalle completo de cada caso solo se abre en el mapa B2G.

## Modo de vista (demo)

Abre el menú lateral (☰) y usa el interruptor **Ciudadano / Administrador**. Cambia la sesión de prueba sin salir de la app: en modo Admin podrás validar/resolver casos y ver el mapa B2G completo.

## Sincronización de datos

- Los reportes viven en un **estado global** (`A.REPORTES`) persistido en `localStorage` (clave `urwater_reportes_v3`).
- Cada cambio emite un evento `reportes:cambio`; el mapa ciudadano y el mapa B2G se repintan solos.
- Un reporte creado desde el modal ciudadano aparece **inmediatamente** en la vista Admin y viceversa.

## Ejecutar en local

Requisito: **Node.js** instalado (o Python).

Opción A (Python):
```
cd ruta/a/awasucre
python -m http.server 8080
```

Opción B (Node):
```
cd ruta/a/awasucre
npx serve .
```

Abrir en el navegador: `http://localhost:8080` (el mapa solicita tiles a OpenStreetMap, se necesita internet).

Demo de OTP: cualquier teléfono + aceptar términos → código mostrado en pantalla: **258036**.

## Desplegar gratis en internet

1. Crea un repositorio en https://github.com/new (público, nombre `urwater`).
2. Sube la carpeta:
   ```
   cd ruta/a/awasucre
   git init
   git add .
   git commit -m "MVP UrWater"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/urwater.git
   git push -u origin main
   ```
3. **GitHub Pages** (más rápido): repo → Settings → Pages → Source: `Deploy from a branch` → `main` / `/ (root)` → Save. Lista en `https://TU_USUARIO.github.io/urwater/`.
4. **Netlify**: https://app.netlify.com/drop → arrastra la carpeta de la app. Te da una URL al instante.
5. **Vercel**: https://vercel.com/new → importa el repo de GitHub (framework: *Other*) → Deploy.

Con cualquiera de las 3 obtienes HTTPS (requisito de la PWA).

## Flujo gamificado

- Al enviar un reporte **no se acreditan puntos automáticamente**: el caso queda como *Enviado*.
- En el panel B2G, ELAPAS lo pasa a *Validado* y luego a *Resuelto* cuando la cuadrilla actúa.
- Al **Resolver**, el reportante recibe **+5 puntos** (acreditación tras validación y procesamiento real del caso).
- El mapa público es anonimizado (círculos sin datos individuales); los datos completos con coordenadas reales solo se muestran en el panel B2G.

## Requisito de seguridad

Este es un **prototipo educativo con datos simulados**. No conecta WhatsApp real ni sube imágenes. Para producción: autenticación real, base de datos, API y geoservicios.