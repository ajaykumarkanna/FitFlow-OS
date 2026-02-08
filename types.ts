export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  lastVisitDate: string;
}

export interface Habit {
  id: string;
  label: string;
  completed: boolean;
  icon: string; // Lucide icon name or emoji
}

export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'awful';
  tags: string[];
}

export interface AppLink {
  id: string;
  name: string;
  url: string; // Deep link or https fallback
  color: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  WORKOUT = 'WORKOUT',
  JOURNAL = 'JOURNAL',
  INSIGHTS = 'INSIGHTS',
  SETTINGS = 'SETTINGS'
}

export interface AIResponse {
  insight: string;
}