import React from 'react';
import { ViewState } from '../types';
import { Home, Book, Activity, BarChart2 } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, icon: <Home size={24} />, label: 'Home' },
    { view: ViewState.JOURNAL, icon: <Book size={24} />, label: 'Log' },
    // { view: ViewState.INSIGHTS, icon: <BarChart2 size={24} />, label: 'Stats' }, // Hidden for MVP
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#161f32]/95 backdrop-blur-md border-t border-gray-800 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => onNavigate(item.view)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-fitness-primary -translate-y-1' : 'text-gray-500'}`}
            >
              <div className={`p-1.5 rounded-xl ${isActive ? 'bg-fitness-primary/10' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
