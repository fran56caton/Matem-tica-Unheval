<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/851b1781-823a-4cdd-b1a5-993b56ebe960

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Museo de Matemática y Física

La portada institucional sigue en `/`. La entrada del museo está en `/museo`
y el recorrido público en `/museo/recorrido/`. El archivo se abre en
`/museo/recorrido/#archivo` y cada ficha se puede enlazar con `#pieza=<id>`.

Las fichas, fotografías, miniaturas y videos están en
`public/museo/recorrido/`. El sitio los sirve como recursos estáticos.
`npm run build` los incluye en `dist`. El museo funciona sin iniciar sesión,
sin claves y sin servicios externos para cargar el álbum.

El código fuente del entorno 3D está en [museo-src/scene.js](museo-src/scene.js).
El navegador usa el paquete preparado `public/museo/recorrido/spatial.js`.
La portada y el recorrido comparten las fuentes y la paleta de
`public/museo/recorrido/identidad.css`.

Para integrarlo al campus desde otro proyecto, apunta al recorrido o monta
el iframe con el módulo [campus-portal.js](public/museo/recorrido/campus-portal.js).
El módulo solicita el modo campus, envía la sala o pieza inicial y devuelve el
foco al punto de entrada al cerrar. Para abrirlo como página independiente,
usa la URL del recorrido.
