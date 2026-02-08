import React from 'react';
import { UserStats, AIResponse, AppLink } from '../types';
import { AppLauncher } from './AppLauncher';
import { Button } from './ui/Button';
import { Flame, Trophy, PlayCircle } from 'lucide-react';
import { LEVEL_TITLES, XP_PER_LEVEL } from '../constants';

interface DashboardProps {
  stats: UserStats;
  insight: AIResponse | null;
  links: AppLink[];
  onUpdateLink: (id: string, url: string, name: string) => void;
  onStartWorkout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, insight, links, onUpdateLink, onStartWorkout }) => {
  const progressToNextLevel = (stats.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100;
  const currentTitle = LEVEL_TITLES[stats.level - 1] || 'Legend';

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="animate-fade-in">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{getGreeting()}</h1>
          <p className="text-fitness-secondary font-medium">Ready to dominate?</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 text-fitness-accent font-bold bg-fitness-card px-3 py-1 rounded-full border border-gray-700">
            <Flame size={18} fill="currentColor" />
            <span>{stats.streak} Day Streak</span>
          </div>
        </div>
      </header>

      {/* Level Card */}
      <div className="bg-gradient-to-r from-fitness-card to-gray-800 rounded-2xl p-5 mb-6 border border-gray-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Trophy size={100} />
        </div>
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-2">
            <div>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Current Level</span>
              <div className="text-2xl font-black text-white flex items-baseline gap-2">
                Level {stats.level} 
                <span className="text-fitness-primary text-sm font-normal px-2 py-0.5 bg-gray-900 rounded-lg">{currentTitle}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-400">{stats.xp} Total XP</span>
            </div>
          </div>
          <div className="w-full bg-gray-900 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-fitness-primary h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(132,204,22,0.5)]"
              style={{ width: `${progressToNextLevel}%` }}
            />
          </div>
          <div className="mt-1 text-right text-[10px] text-gray-500 font-mono">
            {XP_PER_LEVEL - (stats.xp % XP_PER_LEVEL)} XP to next level
          </div>
        </div>
      </div>

      {/* Main Action */}
      <div className="mb-8">
        <Button onClick={onStartWorkout} fullWidth size="lg" className="relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <PlayCircle size={24} className="mr-2" />
          START SESSION
        </Button>
      </div>

      {/* AI Insight */}
      {insight && (
        <div className="bg-fitness-card/50 border border-fitness-secondary/30 rounded-xl p-4 mb-6 backdrop-blur-sm">
          <p className="text-gray-200 text-sm italic border-l-2 border-fitness-secondary pl-3">
            "{insight.insight}"
          </p>
        </div>
      )}

      {/* Deep Links */}
      <div className="mb-2">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Quick Launch</h3>
        <AppLauncher links={links} onUpdateLink={onUpdateLink} />
      </div>
    </div>
  );
};