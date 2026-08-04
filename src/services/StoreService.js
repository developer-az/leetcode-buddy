/**
 * Persistent storage with Electron IPC when available, else localStorage.
 * Works as a full web app on your machine without requiring Electron.
 */

const memory = new Map();
const PREFIX = 'codinggym:';

function canUseLocalStorage() {
  try {
    return typeof localStorage !== 'undefined';
  } catch {
    return false;
  }
}

async function electronGet(key) {
  if (typeof window !== 'undefined' && window.require) {
    try {
      const { ipcRenderer } = window.require('electron');
      return await ipcRenderer.invoke('get-store-value', key);
    } catch {
      return undefined;
    }
  }
  return undefined;
}

async function electronSet(key, value) {
  if (typeof window !== 'undefined' && window.require) {
    try {
      const { ipcRenderer } = window.require('electron');
      await ipcRenderer.invoke('set-store-value', key, value);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export const StoreService = {
  async get(key) {
    const fromElectron = await electronGet(key);
    if (fromElectron !== undefined && fromElectron !== null) return fromElectron;

    if (canUseLocalStorage()) {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw != null) {
        try {
          return JSON.parse(raw);
        } catch {
          return raw;
        }
      }
    }
    return memory.has(key) ? memory.get(key) : null;
  },

  async set(key, value) {
    memory.set(key, value);
    await electronSet(key, value);
    if (canUseLocalStorage()) {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    }
  },

  async getProgress() {
    return (
      (await this.get('progress')) || {
        xp: 0,
        streak: 0,
        lastActiveDate: null,
        completedProblems: {},
        methodMastery: {},
        skillXp: {},
        preferredLanguage: 'javascript',
      }
    );
  },

  async saveProgress(progress) {
    await this.set('progress', progress);
  },

  async getCode(problemId, language) {
    const all = (await this.get('codeDrafts')) || {};
    return all[`${problemId}:${language}`] ?? null;
  },

  async saveCode(problemId, language, code) {
    const all = (await this.get('codeDrafts')) || {};
    all[`${problemId}:${language}`] = code;
    await this.set('codeDrafts', all);
  },

  async getNotepad(problemId) {
    const all = (await this.get('notepads')) || {};
    return all[problemId] ?? '';
  },

  async saveNotepad(problemId, text) {
    const all = (await this.get('notepads')) || {};
    all[problemId] = text;
    await this.set('notepads', all);
  },

  async getNotes() {
    return (await this.get('techniqueNotes')) || [];
  },

  async saveNotes(notes) {
    await this.set('techniqueNotes', notes);
  },

  async upsertNotesFromComments(problemId, problemTitle, methodId, extracted) {
    const notes = await this.getNotes();
    const stamp = new Date().toISOString();
    for (const item of extracted) {
      const existing = notes.findIndex(
        (n) =>
          n.problemId === problemId &&
          n.text === item.text &&
          n.kind === item.kind
      );
      const entry = {
        id: existing >= 0 ? notes[existing].id : `${problemId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        problemId,
        problemTitle,
        methodId: item.methodId || methodId,
        kind: item.kind,
        text: item.text,
        source: 'comment',
        updatedAt: stamp,
        createdAt: existing >= 0 ? notes[existing].createdAt : stamp,
      };
      if (existing >= 0) notes[existing] = entry;
      else notes.unshift(entry);
    }
    await this.saveNotes(notes);
    return notes;
  },

  async addManualNote({ problemId, problemTitle, methodId, text, kind = 'note' }) {
    const notes = await this.getNotes();
    const stamp = new Date().toISOString();
    notes.unshift({
      id: `manual-${Date.now()}`,
      problemId,
      problemTitle,
      methodId,
      kind,
      text,
      source: 'notepad',
      createdAt: stamp,
      updatedAt: stamp,
    });
    await this.saveNotes(notes);
    return notes;
  },

  async markProblemSolved(problem, language) {
    const progress = await this.getProgress();
    const already = progress.completedProblems[problem.id];
    if (!already) {
      progress.xp += problem.xp;
      progress.skillXp[problem.skillId] = (progress.skillXp[problem.skillId] || 0) + problem.xp;
      for (const mid of problem.methodIds) {
        progress.methodMastery[mid] = (progress.methodMastery[mid] || 0) + 1;
      }
    }
    progress.completedProblems[problem.id] = {
      at: new Date().toISOString(),
      language,
      xp: problem.xp,
    };
    progress.preferredLanguage = language;

    const today = new Date().toDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (progress.lastActiveDate === yesterday.toDateString()) {
      progress.streak = (progress.streak || 0) + 1;
    } else if (progress.lastActiveDate !== today) {
      progress.streak = 1;
    }
    progress.lastActiveDate = today;

    await this.saveProgress(progress);
    return progress;
  },

  async touchStreak() {
    const progress = await this.getProgress();
    const today = new Date().toDateString();
    if (progress.lastActiveDate === today) return progress;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (progress.lastActiveDate === yesterday.toDateString()) {
      progress.streak = (progress.streak || 0) + 1;
    } else {
      progress.streak = Math.max(progress.streak || 0, 1);
    }
    progress.lastActiveDate = today;
    await this.saveProgress(progress);
    return progress;
  },
};
