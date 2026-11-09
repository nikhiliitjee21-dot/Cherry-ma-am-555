/**
 * indexedDbCore.ts
 * Core IndexedDB connection manager and transaction engine for Cherry AI Classroom.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

export const DB_NAME = "cherry_offline_db";
export const DB_VERSION = 1;

export const STORES = {
  USER_PROFILES: "user_profiles",
  CLASSROOM_SESSIONS: "classroom_sessions",
  BOARD_SNAPSHOTS: "board_snapshots",
  OFFLINE_SYNC_QUEUE: "offline_sync_queue",
} as const;

export type StoreName = (typeof STORES)[keyof typeof STORES];

let dbInstance: IDBDatabase | null = null;
let dbOpenPromise: Promise<IDBDatabase> | null = null;

/**
 * Initializes and opens the IndexedDB database instance.
 * Gracefully resolves even if IndexedDB is restricted, falling back safely.
 */
export async function getOfflineDB(): Promise<IDBDatabase> {
  if (dbInstance) {
    return dbInstance;
  }
  if (dbOpenPromise) {
    return dbOpenPromise;
  }

  dbOpenPromise = new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      return reject(new Error("IndexedDB is not supported in this environment"));
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // 1. User profiles store (key: uid / active_user)
      if (!db.objectStoreNames.contains(STORES.USER_PROFILES)) {
        db.createObjectStore(STORES.USER_PROFILES, { keyPath: "id" });
      }

      // 2. Classroom active documents & sessions store
      if (!db.objectStoreNames.contains(STORES.CLASSROOM_SESSIONS)) {
        db.createObjectStore(STORES.CLASSROOM_SESSIONS, { keyPath: "id" });
      }

      // 3. Board snapshots store with index on student uid
      if (!db.objectStoreNames.contains(STORES.BOARD_SNAPSHOTS)) {
        const snapshotStore = db.createObjectStore(STORES.BOARD_SNAPSHOTS, { keyPath: "id" });
        snapshotStore.createIndex("by_uid", "uid", { unique: false });
      }

      // 4. Offline sync mutations queue (auto-increment id)
      if (!db.objectStoreNames.contains(STORES.OFFLINE_SYNC_QUEUE)) {
        db.createObjectStore(STORES.OFFLINE_SYNC_QUEUE, { keyPath: "id", autoIncrement: true });
      }
    };

    request.onsuccess = () => {
      dbInstance = request.result;
      dbInstance.onclose = () => {
        dbInstance = null;
        dbOpenPromise = null;
      };
      dbInstance.onerror = (err) => {
        console.warn("[IndexedDB Core] DB Runtime error:", err);
      };
      resolve(dbInstance);
    };

    request.onerror = () => {
      dbOpenPromise = null;
      reject(request.error || new Error("Failed to open IndexedDB"));
    };

    request.onblocked = () => {
      console.warn("[IndexedDB Core] DB open blocked by another tab or connection");
    };
  });

  return dbOpenPromise;
}

/**
 * Generic fetch item by key from an object store
 */
export async function getFromStore<T>(storeName: StoreName, key: IDBValidKey): Promise<T | null> {
  try {
    const db = await getOfflineDB();
    return new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.get(key);

      req.onsuccess = () => {
        resolve(req.result ? (req.result as T) : null);
      };
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error reading from ${storeName}:`, err);
    return null;
  }
}

/**
 * Generic put item into an object store
 */
export async function putIntoStore<T>(storeName: StoreName, value: T): Promise<boolean> {
  try {
    const db = await getOfflineDB();
    return new Promise<boolean>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.put(value);

      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error writing into ${storeName}:`, err);
    return false;
  }
}

/**
 * Generic delete item from an object store
 */
export async function deleteFromStore(storeName: StoreName, key: IDBValidKey): Promise<boolean> {
  try {
    const db = await getOfflineDB();
    return new Promise<boolean>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.delete(key);

      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error deleting from ${storeName}:`, err);
    return false;
  }
}

/**
 * Generic fetch all items from an object store
 */
export async function getAllFromStore<T>(storeName: StoreName): Promise<T[]> {
  try {
    const db = await getOfflineDB();
    return new Promise<T[]>((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.getAll();

      req.onsuccess = () => resolve(req.result as T[]);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error getting all from ${storeName}:`, err);
    return [];
  }
}

/**
 * Count total items inside an object store
 */
export async function countStoreItems(storeName: StoreName): Promise<number> {
  try {
    const db = await getOfflineDB();
    return new Promise<number>((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const req = store.count();

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error counting in ${storeName}:`, err);
    return 0;
  }
}

/**
 * Clears all entries in a specific object store
 */
export async function clearStore(storeName: StoreName): Promise<boolean> {
  try {
    const db = await getOfflineDB();
    return new Promise<boolean>((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const req = store.clear();

      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[IndexedDB Core] Error clearing ${storeName}:`, err);
    return false;
  }
}
