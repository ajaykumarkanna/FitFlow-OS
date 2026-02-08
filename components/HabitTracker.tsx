import React from 'react';
import { Habit } from '../types';
import { CheckCircle2, Circle } from 'lucide-react';

interface HabitTrackerProps {
  habits: Habit[];
  onToggle: (id: string) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onToggle }) => {
  const progress = Math.round((habits.filter(h => h.completed).length / habits.length) * 100);

  return (
    <div className="bg-fitness-card rounded-2xl p-5 mb-6 shadow-lg border border-gray-800">
      <div className="flex justify-between items-end mb-4">
        <h3 className="text-lg font-bold text-white">Daily Rituals</h3>
        <span className="text-fitness-primary font-mono text-sm">{progress}% Done</span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-700 h-2 rounded-full mb-4 overflow-hidden">
        <div 
          className="bg-fitness-primary h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {habits.map((habit) => (
          <button
            key={habit.id}
            onClick={() => onToggle(habit.id)}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{habit.icon}</span>
              <span className={`text-base font-medium transition-colors ${habit.completed ? 'text-gray-400 line-through' : 'text-gray-200'}`}>
                {habit.label}
              </span>
            </div>
            <div className={`transition-transform duration-200 ${habit.completed ? 'scale-110 text-fitness-primary' : 'text-gray-600 group-hover:text-gray-500'}`}>
              {habit.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
