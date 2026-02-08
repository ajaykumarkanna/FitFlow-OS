import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { WorkoutSession } from './components/WorkoutSession';
import { HabitTracker } from './components/HabitTracker';
import { Journal } from './components/Journal';
import { Navigation } from './components/Navigation';
import { ViewState, UserStats, Habit, JournalEntry, AIResponse } from './types';
import { getStats, saveStats, getHabits, saveHabits, getJournal, saveJournalEntry, checkStreak, getLinkOverrides, saveLinkOverride } from './services/storage';
import { fetchDailyInsight } from './services/gemini';
import { XP_PER_LEVEL, DEEP_LINKS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [stats, setStats] = useState<UserStats>(getStats());
  const [habits, setHabits] = useState<Habit[]>(getHabits());
  const [insight, setInsight] = useState<AIResponse | null>(null);
  const [linkOverrides, setLinkOverrides] = useState<Record<string, { url: string; name: string }>>(getLinkOverrides());

  // Merge default links with overrides
  const activeLinks = DEEP_LINKS.map(link => {
    const override = linkOverrides[link.id];
    if (override) {
      return { ...link, url: override.url, name: override.name };
    }
    return link;
  });

  // Initialize
  useEffect(() => {
    // Check Streak
    const updatedStats = checkStreak(stats);
    if (updatedStats.streak !== stats.streak) {
      setStats(updatedStats);
      saveStats(updatedStats);
    }
    
    // Fetch Insight
    const loadInsight = async () => {
      const data = await fetchDailyInsight();
      setInsight(data);
    };
    loadInsight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartWorkout = () => {
    setView(ViewState.WORKOUT);
  };

  const handleFinishWorkout = (duration: number) => {
    const xpGained = Math.floor(duration / 60) * 5 + 50; // 5 XP per min + 50 base
    const newXP = stats.xp + xpGained;
    const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
    
    const newStats = {
      ...stats,
      xp: newXP,
      level: newLevel,
    };
    
    setStats(newStats);
    saveStats(newStats);
    setView(ViewState.DASHBOARD);
    
    // Simulate confetti via simple alert for now or css
    alert(`💪 WORKOUT COMPLETE!\n+${xpGained} XP Gained!`);
  };

  const handleToggleHabit = (id: string) => {
    const updatedHabits = habits.map(h => {
      if (h.id === id) {
        const isCompleting = !h.completed;
        // Grant XP for completing habit
        if (isCompleting) {
          const newStats = { ...stats, xp: stats.xp + 10 };
          setStats(newStats);
          saveStats(newStats);
        }
        return { ...h, completed: isCompleting };
      }
      return h;
    });
    setHabits(updatedHabits);
    saveHabits(updatedHabits);
  };

  const handleSaveJournal = (entry: JournalEntry) => {
    saveJournalEntry(entry);
    // Grant XP for journaling
    const newStats = { ...stats, xp: stats.xp + 15 };
    setStats(newStats);
    saveStats(newStats);
    setView(ViewState.DASHBOARD);
  };

  const handleUpdateLink = (id: string, url: string, name: string) => {
    saveLinkOverride(id, url, name);
    setLinkOverrides(prev => ({ ...prev, [id]: { url, name } }));
  };

  return (
    <div className="min-h-screen bg-fitness-dark text-gray-100 font-sans selection:bg-fitness-primary selection:text-black pb-24">
      <main className="max-w-md mx-auto px-4 py-6 h-screen overflow-y-auto no-scrollbar">
        
        {view === ViewState.DASHBOARD && (
          <>
            <Dashboard 
              stats={stats} 
              insight={insight}
              links={activeLinks}
              onUpdateLink={handleUpdateLink}
              onStartWorkout={handleStartWorkout} 
            />
            <HabitTracker habits={habits} onToggle={handleToggleHabit} />
          </>
        )}

        {view === ViewState.WORKOUT && (
          <WorkoutSession onFinish={handleFinishWorkout} />
        )}

        {view === ViewState.JOURNAL && (
          <Journal onSave={handleSaveJournal} />
        )}

      </main>

      {view !== ViewState.WORKOUT && (
        <Navigation currentView={view} onNavigate={setView} />
      )}
    </div>
  );
};

export default App;