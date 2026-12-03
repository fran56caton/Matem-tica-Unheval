import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import type { Connect, Plugin } from 'vite';

function publicRoutes(): Plugin {
  const directories = ['/museo/recorrido', '/arquitectura'];
  const serveIndex: Connect.NextHandleFunction = (request, response, next) => {
    const url = request.url || '';
    const [pathname, query] = url.split(/\?(.*)/s, 2);
    if (pathname === '/museo/gestion' || pathname === '/museo/gestion/') {
      request.url = '/gestion-museo.html' + (query ? `?${query}` : '');
    }
    const simulator = /^\/simuladores(?:\/[a-z-]+)?\/?$/.test(pathname);
    if (directories.includes(pathname) || (simulator && !pathname.endsWith('/'))) {
      response.writeHead(308, { Location: `${pathname}/${query ? `?${query}` : ''}` });
      response.end();
      return;
    }
    if (pathname.endsWith('/') && (simulator || directories.includes(pathname.slice(0, -1)))) {
      request.url = `${pathname}index.html${query ? `?${query}` : ''}`;
    }
    next();
  };

  return {
    name: 'public-routes',
    configureServer(server) { server.middlewares.use(serveIndex); },
    configurePreviewServer(server) { server.middlewares.use(serveIndex); },
  };
}

export default defineConfig(() => {
  return {
    plugins: [publicRoutes(), react(), tailwindcss()],
    build: {
      rollupOptions: {
        input: {
          home: path.resolve(__dirname, 'index.html'),
          museumAdmin: path.resolve(__dirname, 'gestion-museo.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
