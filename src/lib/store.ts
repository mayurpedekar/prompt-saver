import { migrateRecord, type PromptItem } from './prompts';
const DB = 'prompt-saver', STORE = 'prompts';
export const DB_VERSION = 2;
/**
 * Schema: v1 (Phase 2/3) single `prompts` store.
 * v2 (Phase 4): same store, records gain pinned/deletedAt/quickSlot/versions
 * with defaults filled during upgrade. No records are deleted or recreated.
 */
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
        return;
      }
      // v1 -> v2: backfill defaults in place within the upgrade transaction.
      const store = req.transaction!.objectStore(STORE);
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (!cursor) return;
        cursor.update(migrateRecord(cursor.value as Partial<PromptItem>));
        cursor.continue();
      };
    };
    req.onblocked = () => reject(new Error(
      'Database upgrade blocked by another open tab. Close other Prompt Saver tabs and reload.'));
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => db.close(); // allow future upgrades from other tabs
      resolve(db);
    };
    req.onerror = () => reject(req.error);
  });
}
async function tx<T>(mode: IDBTransactionMode,
  fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    t.oncomplete = () => db.close();
    t.onerror = () => reject(t.error);
  });
}
export const store = {
  async all(): Promise<PromptItem[]> {
    const rows = await tx<PromptItem[]>('readonly',
      s => s.getAll() as IDBRequest<PromptItem[]>);
    return rows.map(migrateRecord);
  },
  put: (p: PromptItem) => tx('readwrite', s => s.put(p)),
  /** Atomic multi-record write: all succeed or the transaction aborts. */
  async putMany(items: PromptItem[]): Promise<void> {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const t = db.transaction(STORE, 'readwrite');
      const s = t.objectStore(STORE);
      for (const p of items) s.put(p);
      t.oncomplete = () => { db.close(); resolve(); };
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error ?? new Error('Transaction aborted'));
    });
  },
  remove: (id: string) => tx('readwrite', s => s.delete(id)),
  clear: () => tx('readwrite', s => s.clear()),
  async replaceAll(items: PromptItem[]) {
    const db = await openDb();
    return new Promise<void>((resolve, reject) => {
      const t = db.transaction(STORE, 'readwrite');
      const s = t.objectStore(STORE);
      s.clear();
      for (const p of items) s.put(p);
      t.oncomplete = () => { db.close(); resolve(); };
      t.onerror = () => reject(t.error);
    });
  },
};
