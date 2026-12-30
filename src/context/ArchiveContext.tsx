import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  BookmarkItem,
  ResearchCollection,
  SourceItem,
  StudyNote,
  UserPreferences,
  WorkbenchBackup
} from '../data/types';
import {
  type ArchiveUserState,
  createBackupPayload,
  INITIAL_USER_STATE,
  loadUserState,
  persistKey,
  restoreFromBackup
} from '../store/archiveDb';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface ArchiveContextValue {
  state: ArchiveUserState;
  loaded: boolean;
  isOnline: boolean;
  swUpdateReady: boolean;
  canInstallPwa: boolean;
  applySwUpdate: () => void;
  triggerPwaInstall: () => Promise<void>;
  setTheme: (theme: UserPreferences['theme']) => void;
  setFontSize: (size: UserPreferences['fontSize']) => void;
  toggleBookmark: (item: Omit<BookmarkItem, 'id' | 'savedAt'>) => void;
  isBookmarked: (entityType: BookmarkItem['entityType'], entityId: string) => boolean;
  addNote: (note: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, patch: Partial<Pick<StudyNote, 'title' | 'content' | 'tags' | 'excerpt'>>) => void;
  deleteNote: (id: string) => void;
  addCollection: (name: string, description: string) => void;
  assignBookmarkCollection: (bookmarkId: string, collectionId: string) => void;
  recordReading: (path: string, title: string, module: string, progress?: number) => void;
  toggleStageCompleted: (stage: number) => void;
  saveStageNote: (stage: number, text: string) => void;
  addCustomSource: (source: Omit<SourceItem, 'id' | 'isUserUploaded'>) => void;
  deleteCustomSource: (id: string) => void;
  addSearchHistory: (query: string) => void;
  clearSearchHistory: () => void;
  exportBackup: () => WorkbenchBackup;
  importBackup: (payload: WorkbenchBackup) => Promise<void>;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

const THEME_COLORS: Record<UserPreferences['theme'], string> = {
  paper: '#F6F2E9',
  dark: '#111214',
  night: '#1A1713'
};

export const ArchiveProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ArchiveUserState>(INITIAL_USER_STATE);
  const [loaded, setLoaded] = useState(false);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [swUpdateReady, setSwUpdateReady] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    loadUserState().then((data) => {
      setState(data);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', state.preferences.theme);
    html.setAttribute('data-font-size', state.preferences.fontSize);
    const metaTheme = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    metaTheme.forEach((m) => {
      m.content = THEME_COLORS[state.preferences.theme];
    });
  }, [state.preferences]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      const swUrl = `${import.meta.env.BASE_URL}sw.js`;
      navigator.serviceWorker
        .register(swUrl)
        .then((reg) => {
          if (reg.waiting) {
            setWaitingWorker(reg.waiting);
            setSwUpdateReady(true);
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setWaitingWorker(newWorker);
                setSwUpdateReady(true);
              }
            });
          });
        })
        .catch(() => {
          // SW registration may be skipped on unsupported environments
        });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const applySwUpdate = useCallback(() => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  }, [waitingWorker]);

  const triggerPwaInstall = useCallback(async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  }, [installEvent]);

  const setTheme = useCallback((theme: UserPreferences['theme']) => {
    setState((prev) => {
      const nextPrefs = { ...prev.preferences, theme };
      void persistKey('preferences', nextPrefs);
      return { ...prev, preferences: nextPrefs };
    });
  }, []);

  const setFontSize = useCallback((fontSize: UserPreferences['fontSize']) => {
    setState((prev) => {
      const nextPrefs = { ...prev.preferences, fontSize };
      void persistKey('preferences', nextPrefs);
      return { ...prev, preferences: nextPrefs };
    });
  }, []);

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'id' | 'savedAt'>) => {
    setState((prev) => {
      const exists = prev.bookmarks.find(
        (b) => b.entityType === item.entityType && b.entityId === item.entityId
      );
      const next = exists
        ? prev.bookmarks.filter((b) => b.id !== exists.id)
        : [
            {
              ...item,
              id: `bm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              savedAt: new Date().toISOString(),
              collectionId: item.collectionId || 'col-default'
            },
            ...prev.bookmarks
          ];
      void persistKey('bookmarks', next);
      return { ...prev, bookmarks: next };
    });
  }, []);

  const isBookmarked = useCallback(
    (entityType: BookmarkItem['entityType'], entityId: string) =>
      state.bookmarks.some((b) => b.entityType === entityType && b.entityId === entityId),
    [state.bookmarks]
  );

  const addNote = useCallback((note: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const created: StudyNote = {
      ...note,
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: now,
      updatedAt: now
    };
    setState((prev) => {
      const next = [created, ...prev.notes];
      void persistKey('notes', next);
      return { ...prev, notes: next };
    });
  }, []);

  const updateNote = useCallback(
    (id: string, patch: Partial<Pick<StudyNote, 'title' | 'content' | 'tags' | 'excerpt'>>) => {
      setState((prev) => {
        const next = prev.notes.map((n) =>
          n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
        );
        void persistKey('notes', next);
        return { ...prev, notes: next };
      });
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    setState((prev) => {
      const next = prev.notes.filter((n) => n.id !== id);
      void persistKey('notes', next);
      return { ...prev, notes: next };
    });
  }, []);

  const addCollection = useCallback((name: string, description: string) => {
    const col: ResearchCollection = {
      id: `col-${Date.now()}`,
      name,
      description,
      createdAt: new Date().toISOString()
    };
    setState((prev) => {
      const next = [...prev.collections, col];
      void persistKey('collections', next);
      return { ...prev, collections: next };
    });
  }, []);

  const assignBookmarkCollection = useCallback((bookmarkId: string, collectionId: string) => {
    setState((prev) => {
      const next = prev.bookmarks.map((b) =>
        b.id === bookmarkId ? { ...b, collectionId } : b
      );
      void persistKey('bookmarks', next);
      return { ...prev, bookmarks: next };
    });
  }, []);

  const recordReading = useCallback((path: string, title: string, module: string, progress = 100) => {
    setState((prev) => {
      const filtered = prev.readingHistory.filter((r) => r.path !== path);
      const existing = prev.readingHistory.find((r) => r.path === path);
      const nextProgress = Math.max(existing?.progress ?? 0, progress);
      const next = [
        { path, title, module, progress: nextProgress, lastReadAt: new Date().toISOString() },
        ...filtered
      ].slice(0, 60);
      void persistKey('readingHistory', next);
      return { ...prev, readingHistory: next };
    });
  }, []);

  const toggleStageCompleted = useCallback((stage: number) => {
    setState((prev) => {
      const exists = prev.completedStages.includes(stage);
      const next = exists
        ? prev.completedStages.filter((s) => s !== stage)
        : [...prev.completedStages, stage].sort((a, b) => a - b);
      void persistKey('completedStages', next);
      return { ...prev, completedStages: next };
    });
  }, []);

  const saveStageNote = useCallback((stage: number, text: string) => {
    setState((prev) => {
      const next = { ...prev.stageNotes, [stage]: text };
      void persistKey('stageNotes', next);
      return { ...prev, stageNotes: next };
    });
  }, []);

  const addCustomSource = useCallback((source: Omit<SourceItem, 'id' | 'isUserUploaded'>) => {
    const created: SourceItem = {
      ...source,
      id: `src-user-${Date.now()}`,
      isUserUploaded: true
    };
    setState((prev) => {
      const next = [created, ...prev.customSources];
      void persistKey('customSources', next);
      return { ...prev, customSources: next };
    });
  }, []);

  const deleteCustomSource = useCallback((id: string) => {
    setState((prev) => {
      const next = prev.customSources.filter((s) => s.id !== id);
      void persistKey('customSources', next);
      return { ...prev, customSources: next };
    });
  }, []);

  const addSearchHistory = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setState((prev) => {
      const next = [trimmed, ...prev.searchHistory.filter((q) => q !== trimmed)].slice(0, 15);
      void persistKey('searchHistory', next);
      return { ...prev, searchHistory: next };
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setState((prev) => {
      void persistKey('searchHistory', []);
      return { ...prev, searchHistory: [] };
    });
  }, []);

  const exportBackup = useCallback(() => createBackupPayload(state), [state]);

  const importBackup = useCallback(async (payload: WorkbenchBackup) => {
    const restored = await restoreFromBackup(payload);
    setState(restored);
  }, []);

  return (
    <ArchiveContext.Provider
      value={{
        state,
        loaded,
        isOnline,
        swUpdateReady,
        canInstallPwa: Boolean(installEvent),
        applySwUpdate,
        triggerPwaInstall,
        setTheme,
        setFontSize,
        toggleBookmark,
        isBookmarked,
        addNote,
        updateNote,
        deleteNote,
        addCollection,
        assignBookmarkCollection,
        recordReading,
        toggleStageCompleted,
        saveStageNote,
        addCustomSource,
        deleteCustomSource,
        addSearchHistory,
        clearSearchHistory,
        exportBackup,
        importBackup
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
};

export function useArchive(): ArchiveContextValue {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used inside ArchiveProvider');
  return ctx;
}
