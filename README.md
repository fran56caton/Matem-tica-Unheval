# Matemática y Física · UNHEVAL

Portal web para la Escuela Profesional de Matemática y Física de la Universidad Nacional Hermilio Valdizán, en Huánuco. Reúne la información académica de la carrera, su memoria en un museo digital y un laboratorio virtual para experimentar con el movimiento de un péndulo.

**[Visitar el portal](https://matem-tica-unheval.vercel.app/)** · [Explorar el museo](https://matem-tica-unheval.vercel.app/museo/recorrido/) · [Probar el péndulo](https://matem-tica-unheval.vercel.app/laboratorios#pendulo) · [Explorar la arquitectura](https://matem-tica-unheval.vercel.app/arquitectura/)

[![Portada del portal de Matemática y Física de la UNHEVAL](docs/previews/portal.webp)](https://matem-tica-unheval.vercel.app/)

## Qué puedes explorar

| Museo digital | Laboratorio del péndulo |
| --- | --- |
| [![Sala 3D del museo con fotografías enmarcadas y mapa lateral](docs/previews/museo.webp)](https://matem-tica-unheval.vercel.app/museo/recorrido/) | [![Simulador del péndulo con mediciones y controles de longitud, gravedad y ángulo](docs/previews/pendulo.webp)](https://matem-tica-unheval.vercel.app/laboratorios#pendulo) |
| Recorre las salas o busca fotos y videos de promociones, danzas, desfiles y actividades universitarias en [el archivo](https://matem-tica-unheval.vercel.app/museo/recorrido/#archivo). | Cambia las condiciones de la prueba, observa la oscilación y guarda experimentos para repetirlos en el mismo navegador. |

El portal también reúne la [malla curricular](https://matem-tica-unheval.vercel.app/malla-curricular), los [perfiles y objetivos académicos](https://matem-tica-unheval.vercel.app/perfil-objetivos) y los [documentos oficiales](https://matem-tica-unheval.vercel.app/documentos) de la carrera.

## Arquitectura interactiva

[![Mapa del frontend, el museo 3D, el motor WebAssembly y la publicación mediante GitHub y Vercel](public/arquitectura/diagrama.webp)](https://matem-tica-unheval.vercel.app/arquitectura/)

**[Abrir la presentación técnica](https://matem-tica-unheval.vercel.app/arquitectura/)** para seguir una visita, ejecutar el recorrido del péndulo o ver cómo se publica una foto. El diagrama enlaza al código responsable de cada parte. [Abrir solo el diagrama](https://matem-tica-unheval.vercel.app/arquitectura/diagrama.html) · [Ver la especificación de Archify](docs/arquitectura/unheval.architecture.json)

## Ejecutar en local

Necesitas Node.js 22.12 o posterior en una rama LTS y npm. El portal, el museo y el laboratorio se pueden explorar sin credenciales.

```sh
git clone https://github.com/fran56caton/Matem-tica-Unheval.git
cd Matem-tica-Unheval
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para comprobar los tipos y generar la versión de producción, ejecuta `npm run lint` y `npm run build`. La salida queda en `dist/` y las rutas de producción se configuran en [vercel.json](vercel.json).

## Cómo está construido

| Parte | Implementación |
| --- | --- |
| Portal académico | React, TypeScript, Vite y CSS. Las rutas se definen en [src/App.tsx](src/App.tsx). |
| Museo y recorrido | [JavaScript del entorno 3D](museo-src/scene.js) y [galería pública](public/museo/recorrido/) con fotos, videos y fichas. |
| Motor del péndulo | [C++](native/pendulum.cpp) compilado a WebAssembly con [Python y Zig](scripts/build_pendulum.py). |
| Experimentos | [Esquema SQL](src/lab/experiments.sql) y SQLite mediante `sql.js`. Los datos se guardan en IndexedDB en el navegador. |
| Publicación de fotos | La [función de Vercel](api/museum-admin.ts) autoriza al editor y utiliza la [API de GitHub](server/museumGithub.ts) para publicar imágenes y fichas en un commit. |
| Publicación | Vite genera los archivos estáticos. Vercel aloja el sitio y despliega los cambios de `main`. |

## Mantener el proyecto

<details>
<summary>Publicar fotos y editar el catálogo del museo</summary>

El material público está en [`public/museo/recorrido/`](public/museo/recorrido/). `media/` contiene recursos del museo, `recientes/` las incorporaciones recientes y `aportes/` el material importado al archivo.

El [panel de gestión](https://matem-tica-unheval.vercel.app/museo/gestion) permite a `fran56caton` iniciar sesión con GitHub, publicar fotos por lotes y editar fichas del archivo. Publica las imágenes WebP, sus miniaturas y [el catálogo del panel](public/museo/recorrido/panel-aportes.js) en un solo commit. Vercel incorpora el commit al museo público con el siguiente despliegue.

El acceso se configura con una aplicación privada de GitHub instalada únicamente en este repositorio, con **Contents: Read and write** y la URL de retorno `https://matem-tica-unheval.vercel.app/api/museum-admin`. Vercel usa `MUSEUM_GITHUB_CLIENT_ID`, `MUSEUM_GITHUB_CLIENT_SECRET` y `MUSEUM_SESSION_KEY`. La clave de sesión debe contener 32 bytes aleatorios codificados en Base64 URL. Las credenciales se administran como variables sensibles en Vercel.

Para incorporar una foto desde el código, agrega su versión WebP y su miniatura y registra en [`aportes.js`](public/museo/recorrido/aportes.js) un identificador único, la colección, el título, la descripción, la fecha y la fuente.

</details>

<details>
<summary>Integrar el recorrido en otro campus virtual</summary>

Usa el [enlace al recorrido](https://matem-tica-unheval.vercel.app/museo/recorrido/) o monta el iframe desde tu proyecto con [`campus-portal.js`](public/museo/recorrido/campus-portal.js). El módulo abre el modo campus, permite indicar la sala o pieza inicial y devuelve el foco al punto de entrada al cerrar. Las piezas también admiten enlaces directos con `#pieza=<id>`.

</details>

<details>
<summary>Regenerar el motor WebAssembly</summary>

El [binario WebAssembly](public/laboratorios-assets/pendulum.wasm) está versionado y el build de Vite lo incluye. Para regenerarlo después de modificar el motor, usa Python y Zig 0.15.2 desde la raíz del repositorio.

```sh
python scripts/build_pendulum.py
python scripts/build_pendulum.py --check
```

</details>
