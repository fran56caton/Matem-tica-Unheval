import { readFile } from 'node:fs/promises';
import { getPHPLoaderModule } from '@php-wasm/node-8-4';
import { PHP, loadPHPRuntime } from '@php-wasm/universal';

const files = [
  'server/laboratory/endpoint.php',
  'server/laboratory/Practice.php',
  'server/laboratory/Reference.php',
  'server/laboratory/Report.php',
  'shared/laboratory/experiments.json',
];
const limit = 8192;
let runtime;

async function start() {
  const php = new PHP(await loadPHPRuntime(await getPHPLoaderModule()));
  php.mkdir('/app/server/laboratory');
  php.mkdir('/app/shared/laboratory');
  for (const file of files) {
    php.writeFile('/app/' + file, await readFile(new URL('../' + file, import.meta.url)));
  }
  return php;
}

function error(response, status, message) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify({ error: message }));
}

async function payload(request) {
  if (request.body !== undefined) {
    if (Buffer.isBuffer(request.body)) return request.body;
    return Buffer.from(typeof request.body === 'string' ? request.body : JSON.stringify(request.body));
  }
  const chunks = [];
  let size = 0;
  for await (const part of request) {
    const chunk = Buffer.from(part);
    size += chunk.length;
    if (size > limit) return;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(request, response) {
  try {
    if (request.method === 'POST' && Number(request.headers['content-length']) > limit) {
      return error(response, 413, 'La solicitud supera el tamaño permitido.');
    }
    const input = request.method === 'POST' ? await payload(request) : Buffer.alloc(0);
    if (!input || input.length > limit) {
      return error(response, 413, 'La solicitud supera el tamaño permitido.');
    }

    runtime ??= start().catch((cause) => {
      runtime = undefined;
      throw cause;
    });
    const php = await runtime;
    const result = await php.run({
      scriptPath: '/app/server/laboratory/endpoint.php',
      relativeUri: '/api/lab-report',
      method: request.method === 'POST' ? 'POST' : 'GET',
      headers: { 'Content-Type': request.headers['content-type'] ?? '' },
      body: input,
    });
    response.writeHead(result.httpStatusCode, result.headers);
    response.end(result.bytes);
  } catch (cause) {
    if (cause instanceof SyntaxError) return error(response, 400, 'No se pudo interpretar el JSON.');
    console.error('UNHEVAL laboratory PHP runtime:', cause instanceof Error ? cause.message : 'Error inesperado');
    error(response, 500, 'No se pudo evaluar la práctica. Inténtalo nuevamente.');
  }
}
