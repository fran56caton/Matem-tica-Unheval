# Documentación de las prácticas y motores de simulación

Las prácticas abarcan trayectorias, osciladores, órbitas, colisiones, circuitos RC, interferencia, lentes, difusión térmica, integración y probabilidad. Cada una incluye parámetros, escenarios, gráficas, exportación CSV y un ejercicio guiado. La interfaz usa Arial y toma como referencia los principios de exploración de PhET. [Prácticas en línea](https://matem-tica-unheval.vercel.app/simuladores/) · [Investigación de PhET](https://phet.colorado.edu/en/research)

| Componente | Implementación |
| --- | --- |
| Interfaz | Next.js App Router y React exportan la galería y sus prácticas en TypeScript. [Rutas y diseño](app/) |
| Motores | Los modelos en C++20 se compilan a WebAssembly y ejecutan las simulaciones en el navegador. [Código de los modelos](../../native/laboratory/) |
| Evaluación | PHP valida las predicciones con un cálculo independiente y genera informes Markdown. Vercel ejecuta el intérprete PHP en WebAssembly dentro de una función Node.js. [Lógica de evaluación](../../server/laboratory/) · [Función de Vercel](../../api/lab-report.mjs) |
| Péndulo y experimentos guardados | Motor C++ y almacenamiento local en IndexedDB mediante SQLite y `sql.js`. [Motor del péndulo](../../native/pendulum.cpp) · [Esquema SQL](../../src/lab/experiments.sql) · [Péndulo en línea](https://matem-tica-unheval.vercel.app/laboratorios#pendulo) |

La evaluación no requiere una cuenta ni guarda las entregas en el servidor.

## Compilar y comprobar WebAssembly

Los binarios del [péndulo](../../public/laboratorios-assets/pendulum.wasm) y de las [prácticas](../../public/laboratorios-assets/laboratory.wasm) están versionados. Tras editar los motores, usa Python y Zig 0.15.2 desde la raíz del repositorio.

```sh
python scripts/build_pendulum.py
python scripts/build_pendulum.py --check
node scripts/build-laboratory.mjs
node scripts/check-laboratory.mjs
```

`npm run build` exporta la aplicación de Next.js y copia su salida a `dist/simuladores/`. [Configuración de Next.js](next.config.mjs) · [Script de exportación](../../scripts/export-laboratory.mjs)
