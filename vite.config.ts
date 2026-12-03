import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import type { Connect, Plugin } from 'vite';

function museumDirectory(): Plugin {
  const serveIndex: Connect.NextHandleFunction = (request, response, next) => {
    const url = request.url || '';
    const [pathname, query] = url.split(/\?(.*)/s, 2);
    if (pathname === '/museo/gestion' || pathname === '/museo/gestion/') {
      request.url = '/gestion-museo.html' + (query ? `?${query}` : '');
    }
    if (pathname === '/museo/recorrido') {
      response.writeHead(308, { Location: `/museo/recorrido/${query ? `?${query}` : ''}` });
      response.end();
      return;
    }
    if (pathname === '/museo/recorrido/') {
      request.url = url.replace('/museo/recorrido/', '/museo/recorrido/index.html');
    }
    next();
  };

  return {
    name: 'museum-directory',
    configureServer(server) { server.middlewares.use(serveIndex); },
    configurePreviewServer(server) { server.middlewares.use(serveIndex); },
  };
}

export default defineConfig(() => {
  return {
    plugins: [museumDirectory(), react(), tailwindcss()],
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
