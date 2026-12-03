import initSqlJs, { type Database } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url&no-inline';
import schema from './experiments.sql?raw';
import type { PendulumSettings } from './pendulum';

export type Experiment = PendulumSettings & { id: string; name: string };

const storeName = 'databases';
const snapshotKey = 'experiments.sqlite';

let sqlitePromise: ReturnType<typeof initSqlJs> | undefined;
let storagePromise: Promise<IDBDatabase> | undefined;

function openStorage() {
  storagePromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('unheval-pendulum', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => {
        database.close();
        storagePromise = undefined;
      };
      resolve(database);
    };
  }).catch((error: unknown) => {
    storagePromise = undefined;
    throw error;
  });
  return storagePromise;
}

async function withDatabase<T>(mode: 'readonly' | 'readwrite', action: (db: Database) => T): Promise<T> {
  sqlitePromise ??= initSqlJs({ locateFile: () => wasmUrl }).catch((error: unknown) => {
    sqlitePromise = undefined;
    throw error;
  });
  const [sqlite, storage] = await Promise.all([sqlitePromise, openStorage()]);

  return new Promise((resolve, reject) => {
    // Read and replace the snapshot in the same transaction so concurrent tabs
    // see the latest committed database before writing.
    const transaction = storage.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const request = store.get(snapshotKey);
    let result: T;
    transaction.oncomplete = () => resolve(result);
    transaction.onabort = () => reject(transaction.error ?? new Error('No se guardó el experimento'));
    request.onsuccess = () => {
      let database: Database | undefined;
      try {
        database = new sqlite.Database(request.result as Uint8Array | undefined);
        database.run(schema);
        result = action(database);
        if (mode === 'readwrite') store.put(database.export(), snapshotKey);
      } catch (error) {
        reject(error);
        transaction.abort();
      } finally {
        database?.close();
      }
    };
  });
}

function listExperiments(db: Database): Experiment[] {
  const rows = db.exec(
    'SELECT id, name, length_m, gravity_m_s2, initial_angle_deg FROM experiments ORDER BY created_at DESC, id DESC',
  )[0]?.values ?? [];

  return rows.map(([id, name, length, gravity, angle]) => ({
    id: String(id), name: String(name), length: Number(length), gravity: Number(gravity), angle: Number(angle),
  }));
}

export function getExperiments() {
  return withDatabase('readonly', listExperiments);
}

export function saveExperiment(name: string, settings: PendulumSettings) {
  return withDatabase('readwrite', (database) => {
    database.run(
      'INSERT INTO experiments (id, name, length_m, gravity_m_s2, initial_angle_deg, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      [crypto.randomUUID(), name.trim(), settings.length, settings.gravity, settings.angle, Date.now()],
    );
    return listExperiments(database);
  });
}

export function deleteExperiment(id: string) {
  return withDatabase('readwrite', (database) => {
    database.run('DELETE FROM experiments WHERE id = ?', [id]);
    return listExperiments(database);
  });
}
