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
`recientes/` contiene las incorporaciones recientes, `media/` aloja recursos
del museo y `aportes/` contiene material importado al archivo. Para incorporar
una foto al recorrido, agrega la imagen y su miniatura en WebP y registra la
ficha en [aportes.js](public/museo/recorrido/aportes.js), con un identificador
único, colección, título, descripción, fecha y fuente.
`npm run build` los incluye en `dist`. El museo funciona sin iniciar sesión,
sin claves y sin servicios externos para cargar el álbum.

El panel `/museo/gestion` prepara lotes de fotos y edita fichas publicadas
desde el panel. Se accede con un token de GitHub de permisos detallados para
`fran56caton/Matem-tica-Unheval` y permiso **Contents: Read and write**.
El panel conserva la credencial en memoria durante la sesión y envía las
operaciones directamente a GitHub. Publicar crea un único commit en `main`
con las imágenes WebP, sus miniaturas y
[el catálogo del panel](public/museo/recorrido/panel-aportes.js). La integración
de GitHub con Vercel publica el commit. Los archivos y las fichas son públicos.

El código fuente del entorno 3D está en [museo-src/scene.js](museo-src/scene.js).
El navegador usa el paquete preparado `public/museo/recorrido/spatial.js`.
La portada y el recorrido comparten las fuentes y la paleta de
`public/museo/recorrido/identidad.css`.

Para integrarlo al campus desde otro proyecto, apunta al recorrido o monta
el iframe con el módulo [campus-portal.js](public/museo/recorrido/campus-portal.js).
El módulo solicita el modo campus, envía la sala o pieza inicial y devuelve el
foco al punto de entrada al cerrar. Para abrirlo como página independiente,
usa la URL del recorrido.

## Laboratorio del péndulo

El simulador está en `/laboratorios#pendulo`. El motor de física vive en
[native/pendulum.cpp](native/pendulum.cpp) y la aplicación ejecuta su binario
WebAssembly en el navegador. Para regenerarlo, usa Python y Zig 0.15.2 desde
la raíz del repositorio.

```sh
python scripts/build_pendulum.py
python scripts/build_pendulum.py --check
npm run lint
npm run build
```

El binario compilado está versionado. El despliegue estándar con Vite usa
ese archivo, así que instalar Zig se requiere al modificar el motor, no al
compilar el sitio. El esquema de SQLite se encuentra en
[experiments.sql](src/lab/experiments.sql). Los experimentos se guardan en
SQLite mediante sql.js y se conservan en IndexedDB en el mismo navegador.
