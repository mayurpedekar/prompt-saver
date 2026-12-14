import type { PromptItem } from './prompts';
const DB='prompt-saver', STORE='prompts';
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>{ const db=req.result;
      if(!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE,{keyPath:'id'}); };
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
  });
}
async function tx<T>(mode:IDBTransactionMode, fn:(s:IDBObjectStore)=>IDBRequest<T>): Promise<T> {
  const db=await openDb();
  return new Promise((resolve,reject)=>{
    const t=db.transaction(STORE,mode); const req=fn(t.objectStore(STORE));
    req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
    t.oncomplete=()=>db.close();
  });
}
export const store={
  all:()=>tx<PromptItem[]>('readonly',s=>s.getAll() as IDBRequest<PromptItem[]>),
  put:(p:PromptItem)=>tx('readwrite',s=>s.put(p)),
  remove:(id:string)=>tx('readwrite',s=>s.delete(id)),
  clear:()=>tx('readwrite',s=>s.clear()),
  async replaceAll(items:PromptItem[]){ await store.clear(); for(const p of items) await store.put(p); },
};
