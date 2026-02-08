import { UserStats, Habit, JournalEntry } from '../types';
import { DEFAULT_HABITS } from '../constants';

const KEYS = {
  STATS: 'fitflow_stats',
  HABITS: 'fitflow_habits',
  JOURNAL: 'fitflow_journal',
  LAST_OPEN: 'fitflow_last_open',
  LINK_OVERRIDES: 'fitflow_link_overrides'
};

export const getStats = (): UserStats => {
  const stored = localStorage.getItem(KEYS.STATS);
  if (stored) return JSON.parse(stored);
  return { xp: 0, level: 1, streak: 0, lastVisitDate: new Date().toISOString() };
};

export const saveStats = (stats: UserStats) => {
  localStorage.setItem(KEYS.STATS, JSON.stringify(stats));
};

export const getHabits = (): Habit[] => {
  const stored = localStorage.getItem(KEYS.HABITS);
  const today = new Date().toDateString();
  const lastOpen = localStorage.getItem(KEYS.LAST_OPEN);
  
  if (lastOpen !== today) {
    if (stored) {
       const parsedHabits = JSON.parse(stored);
       return parsedHabits;
    }
  }

  return stored ? JSON.parse(stored) : DEFAULT_HABITS;
};

export const saveHabits = (habits: Habit[]) => {
  localStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
  localStorage.setItem(KEYS.LAST_OPEN, new Date().toDateString());
};

export const getJournal = (): JournalEntry[] => {
  const stored = localStorage.getItem(KEYS.JOURNAL);
  return stored ? JSON.parse(stored) : [];
};

export const saveJournalEntry = (entry: JournalEntry) => {
  const current = getJournal();
  const updated = [entry, ...current];
  localStorage.setItem(KEYS.JOURNAL, JSON.stringify(updated));
};

export const checkStreak = (stats: UserStats): UserStats => {
  const lastDate = new Date(stats.lastVisitDate).toDateString();
  const today = new Date().toDateString();
  
  if (lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastDate === yesterday.toDateString()) {
      return { ...stats, streak: stats.streak + 1, lastVisitDate: new Date().toISOString() };
    } else {
      const isInit = stats.lastVisitDate === new Date().toISOString(); 
      return { ...stats, streak: isInit ? 1 : 1, lastVisitDate: new Date().toISOString() };
    }
  }
  return stats;
};

export const getLinkOverrides = (): Record<string, { url: string; name: string }> => {
  try {
    const stored = localStorage.getItem(KEYS.LINK_OVERRIDES);
    return stored ? JSON.parse(stored) : {};
  } catch (e) { return {}; }
};

export const saveLinkOverride = (id: string, url: string, name: string) => {
  const current = getLinkOverrides();
  current[id] = { url, name };
  localStorage.setItem(KEYS.LINK_OVERRIDES, JSON.stringify(current));
};