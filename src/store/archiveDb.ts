import type {
  BookmarkItem,
  ReadingRecord,
  ResearchCollection,
  SourceItem,
  StudyNote,
  UserPreferences,
  WorkbenchBackup
} from '../data/types';

const DB_NAME = 'decade_of_turmoil_archive_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';
const LS_PREFIX = 'dota_fallback_';

function openDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGet<T>(key: string, fallback: T): Promise<T> {
  const db = await openDb();
  if (!db) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        if (req.result !== undefined) {
          resolve(req.result as T);
        } else {
          try {
            const raw = localStorage.getItem(LS_PREFIX + key);
            resolve(raw ? (JSON.parse(raw) as T) : fallback);
          } catch {
            resolve(fallback);
          }
        }
      };
      req.onerror = () => resolve(fallback);
    } catch {
      resolve(fallback);
    }
  });
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
  } catch {
    // localStorage quota fallback ignored when IndexedDB succeeds
  }
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'paper',
  fontSize: 'md'
};

export interface ArchiveUserState {
  bookmarks: BookmarkItem[];
  notes: StudyNote[];
  collections: ResearchCollection[];
  readingHistory: ReadingRecord[];
  completedStages: number[];
  stageNotes: Record<number, string>;
  customSources: SourceItem[];
  searchHistory: string[];
  preferences: UserPreferences;
}

export const INITIAL_USER_STATE: ArchiveUserState = {
  bookmarks: [],
  notes: [],
  collections: [
    {
      id: 'col-default',
      name: '核心精读目录',
      description: '用于收纳重点历史事件、关键人物与原始文件。',
      createdAt: new Date().toISOString()
    }
  ],
  readingHistory: [],
  completedStages: [],
  stageNotes: {},
  customSources: [],
  searchHistory: [],
  preferences: DEFAULT_PREFERENCES
};

export async function loadUserState(): Promise<ArchiveUserState> {
  const [
    bookmarks,
    notes,
    collections,
    readingHistory,
    completedStages,
    stageNotes,
    customSources,
    searchHistory,
    preferences
  ] = await Promise.all([
    idbGet<BookmarkItem[]>('bookmarks', INITIAL_USER_STATE.bookmarks),
    idbGet<StudyNote[]>('notes', INITIAL_USER_STATE.notes),
    idbGet<ResearchCollection[]>('collections', INITIAL_USER_STATE.collections),
    idbGet<ReadingRecord[]>('readingHistory', INITIAL_USER_STATE.readingHistory),
    idbGet<number[]>('completedStages', INITIAL_USER_STATE.completedStages),
    idbGet<Record<number, string>>('stageNotes', INITIAL_USER_STATE.stageNotes),
    idbGet<SourceItem[]>('customSources', INITIAL_USER_STATE.customSources),
    idbGet<string[]>('searchHistory', INITIAL_USER_STATE.searchHistory),
    idbGet<UserPreferences>('preferences', INITIAL_USER_STATE.preferences)
  ]);

  return {
    bookmarks,
    notes,
    collections: collections.length > 0 ? collections : INITIAL_USER_STATE.collections,
    readingHistory,
    completedStages,
    stageNotes,
    customSources,
    searchHistory,
    preferences
  };
}

export async function persistKey<K extends keyof ArchiveUserState>(
  key: K,
  value: ArchiveUserState[K]
): Promise<void> {
  await idbSet(key, value);
}

export function createBackupPayload(state: ArchiveUserState): WorkbenchBackup {
  return {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    ...state
  };
}

export async function restoreFromBackup(payload: WorkbenchBackup): Promise<ArchiveUserState> {
  const sanitized: ArchiveUserState = {
    bookmarks: Array.isArray(payload.bookmarks) ? payload.bookmarks : [],
    notes: Array.isArray(payload.notes) ? payload.notes : [],
    collections:
      Array.isArray(payload.collections) && payload.collections.length > 0
        ? payload.collections
        : INITIAL_USER_STATE.collections,
    readingHistory: Array.isArray(payload.readingHistory) ? payload.readingHistory : [],
    completedStages: Array.isArray(payload.completedStages) ? payload.completedStages : [],
    stageNotes: payload.stageNotes && typeof payload.stageNotes === 'object' ? payload.stageNotes : {},
    customSources: Array.isArray(payload.customSources) ? payload.customSources : [],
    searchHistory: Array.isArray(payload.searchHistory) ? payload.searchHistory : [],
    preferences:
      payload.preferences && typeof payload.preferences === 'object'
        ? payload.preferences
        : DEFAULT_PREFERENCES
  };

  await Promise.all(
    (Object.keys(sanitized) as (keyof ArchiveUserState)[]).map((k) =>
      persistKey(k, sanitized[k])
    )
  );
  return sanitized;
}
