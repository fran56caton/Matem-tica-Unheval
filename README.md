# Matemática y Física · UNHEVAL

Portal institucional de la Escuela Profesional de Matemática y Física de la Universidad Nacional Hermilio Valdizán, en Huánuco, Perú. Reúne información académica para estudiantes y postulantes y conserva la memoria de la carrera en un museo digital.

**[Visitar el portal](https://matem-tica-unheval.vercel.app/)** · [Consultar la malla curricular](https://matem-tica-unheval.vercel.app/malla-curricular) · [Explorar el museo digital](https://matem-tica-unheval.vercel.app/museo/recorrido/)

[![Portada del portal de Matemática y Física de la UNHEVAL](docs/previews/portal.webp)](https://matem-tica-unheval.vercel.app/)

## Información académica

| Sección | Contenido |
| --- | --- |
| [Plan de estudios](https://matem-tica-unheval.vercel.app/malla-curricular) | Asignaturas organizadas por ciclo, créditos y prerrequisitos. |
| [Perfiles y objetivos](https://matem-tica-unheval.vercel.app/perfil-objetivos) | Objetivos académicos, perfil de ingreso y competencias de egreso. |
| [Documentos](https://matem-tica-unheval.vercel.app/documentos) | Plan de estudios, normativa y documentos institucionales. |
| [Investigación](https://matem-tica-unheval.vercel.app/investigacion) | Líneas de investigación y recursos de la carrera. |

## Museo digital

El museo reúne fotografías y videos de promociones, celebraciones, actividades deportivas y encuentros académicos. Sus salas permiten recorrer la colección en 3D y el archivo permite buscar recuerdos y consultar sus fichas. [Recorrer las salas](https://matem-tica-unheval.vercel.app/museo/recorrido/) · [Consultar el archivo](https://matem-tica-unheval.vercel.app/museo/recorrido/#archivo)

[![Sala de tradiciones y celebraciones del museo digital](docs/previews/museo.webp)](https://matem-tica-unheval.vercel.app/museo/recorrido/)

## Arquitectura

| Componente | Implementación |
| --- | --- |
| Portal | React, TypeScript y Vite. [Rutas del portal](src/App.tsx) |
| Museo | Recorrido 3D con Three.js y catálogo multimedia. [Código del recorrido](museo-src/) · [Archivo público](public/museo/recorrido/) |
| Gestión editorial | Acceso mediante GitHub y publicación de fotografías y fichas en un solo commit. [Función de administración](api/museum-admin.ts) |
| Despliegue | Vercel publica la rama `main`. [Configuración de rutas](vercel.json) |

[Ver la arquitectura interactiva](https://matem-tica-unheval.vercel.app/arquitectura/)

### Lenguajes del código

| Lenguaje | Porcentaje | Lenguaje | Porcentaje |
| --- | ---: | --- | ---: |
| TypeScript | 47,47 % | C++ | 3,39 % |
| CSS | 21,47 % | PHP | 2,38 % |
| JavaScript | 19,97 % | Python | 0,30 % |
| HTML | 4,93 % | SQL | 0,09 % |

Medición con GitHub Linguist sobre el código de la rama principal. Next.js es un framework y sus archivos se contabilizan bajo TypeScript.

## Desarrollo local

Requiere Node.js 24.18 o posterior dentro de la rama 24 y npm 11.16 o posterior.

```sh
git clone https://github.com/fran56caton/Matem-tica-Unheval.git
cd Matem-tica-Unheval
npm ci
npm run dev
```

El portal de desarrollo se abre en [localhost:3000](http://localhost:3000). Ejecuta `npm run lint` para comprobar los tipos y `npm run build` para generar la distribución en `dist/`.

<details>
<summary>Gestionar el catálogo del museo</summary>

El material público está en [el directorio del museo](public/museo/recorrido/). `media/` contiene recursos del museo, `recientes/` las incorporaciones recientes y `aportes/` el material importado al archivo.

El [panel de gestión](https://matem-tica-unheval.vercel.app/museo/gestion) permite a la cuenta administradora publicar fotografías y editar fichas del archivo. El panel guarda las imágenes WebP, sus miniaturas y [el catálogo](public/museo/recorrido/panel-aportes.js) en un solo commit. El siguiente despliegue incorpora el cambio al museo público.

El acceso requiere una aplicación privada de GitHub instalada en este repositorio, permiso de lectura y escritura de contenidos y URL de retorno `https://matem-tica-unheval.vercel.app/api/museum-admin`. Configura `MUSEUM_GITHUB_CLIENT_ID`, `MUSEUM_GITHUB_CLIENT_SECRET` y `MUSEUM_SESSION_KEY` como variables sensibles de Vercel. La clave de sesión debe contener 32 bytes aleatorios codificados en Base64 URL.

Para incorporar una foto desde el código, agrega su versión WebP, su miniatura y una ficha con identificador, colección, título, descripción, fecha y fuente. [Catálogo de aportes](public/museo/recorrido/aportes.js)

</details>

<details>
<summary>Integrar el museo en un campus virtual</summary>

El módulo [campus-portal.js](public/museo/recorrido/campus-portal.js) abre el recorrido en un iframe, permite indicar la sala o pieza inicial y devuelve el foco al punto de entrada al cerrar. Para enlazar una pieza directamente, añade `#pieza=<id>` a la URL del recorrido. [Abrir el recorrido](https://matem-tica-unheval.vercel.app/museo/recorrido/)

</details>
