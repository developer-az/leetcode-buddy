import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { StoreService } from '../services/StoreService';

const empty = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedProblems: {},
  methodMastery: {},
  skillXp: {},
  preferredLanguage: 'javascript',
};

let snapshot = { progress: empty, notes: [], ready: false, version: 0 };
const listeners = new Set();

function emit() {
  snapshot = { ...snapshot, version: snapshot.version + 1 };
  listeners.forEach((l) => l());
}

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return snapshot;
}

async function bootstrap() {
  const [p, n] = await Promise.all([StoreService.getProgress(), StoreService.getNotes()]);
  snapshot = { progress: p, notes: n, ready: true, version: snapshot.version + 1 };
  listeners.forEach((l) => l());
}

bootstrap();

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const refresh = useCallback(async () => {
    const [p, n] = await Promise.all([StoreService.getProgress(), StoreService.getNotes()]);
    snapshot = { ...snapshot, progress: p, notes: n, ready: true };
    emit();
  }, []);

  const setProgress = useCallback((p) => {
    snapshot = { ...snapshot, progress: typeof p === 'function' ? p(snapshot.progress) : p };
    emit();
  }, []);

  const setNotes = useCallback((n) => {
    snapshot = { ...snapshot, notes: typeof n === 'function' ? n(snapshot.notes) : n };
    emit();
  }, []);

  const value = useMemo(
    () => ({
      progress: snap.progress,
      notes: snap.notes,
      ready: snap.ready,
      setProgress,
      setNotes,
      refresh,
      async markSolved(problem, language) {
        const next = await StoreService.markProblemSolved(problem, language);
        snapshot = { ...snapshot, progress: next };
        emit();
        return next;
      },
      async persistNotes(list) {
        await StoreService.saveNotes(list);
        snapshot = { ...snapshot, notes: list };
        emit();
      },
    }),
    [snap.progress, snap.notes, snap.ready, refresh, setProgress, setNotes]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
