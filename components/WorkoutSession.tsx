import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Play, Pause, Square, Timer, Droplets } from 'lucide-react';
import { generatePostWorkoutAnalysis } from '../services/gemini';

interface WorkoutSessionProps {
  onFinish: (duration: number) => void;
}

export const WorkoutSession: React.FC<WorkoutSessionProps> = ({ onFinish }) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  // Hydration reminder every 15 minutes (900 seconds)
  useEffect(() => {
    if (seconds > 0 && seconds % 900 === 0) {
      // In a real app this would be a system notification
      alert("💧 Hydration Check! Take a sip of water.");
    }
  }, [seconds]);

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinish = async () => {
    setFinishing(true);
    // Simulate AI summary generation delay
    await new Promise(resolve => setTimeout(resolve, 800));
    onFinish(seconds);
  };

  if (finishing) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-pulse">
        <h2 className="text-2xl font-bold text-fitness-primary mb-2">Saving Workout...</h2>
        <p className="text-gray-400">Syncing XP and generating insights.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Pulsing Ring */}
        <div className="relative mb-12">
           <div className={`absolute inset-0 bg-fitness-primary opacity-20 blur-xl rounded-full ${isActive ? 'animate-pulse-slow' : ''}`}></div>
           <div className="relative border-4 border-fitness-card rounded-full w-64 h-64 flex items-center justify-center bg-fitness-dark shadow-2xl">
              <div className="text-center">
                <Timer size={32} className={`mx-auto mb-2 ${isActive ? 'text-fitness-primary' : 'text-gray-500'}`} />
                <div className="text-5xl font-mono font-bold tracking-wider text-white">
                  {formatTime(seconds)}
                </div>
                <div className="text-gray-400 text-sm mt-2 font-medium uppercase tracking-widest">
                  {isActive ? 'Session Active' : 'Paused'}
                </div>
              </div>
           </div>
        </div>

        {/* Dynamic Tips */}
        <div className="max-w-xs text-center mb-8 bg-fitness-card p-4 rounded-xl border border-gray-800">
           <p className="text-gray-300 text-sm">
             "Pain is weakness leaving the body. Keep pushing!"
           </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <Button 
          variant="secondary" 
          onClick={() => setIsActive(!isActive)}
          className="flex flex-col items-center py-6 gap-2"
        >
          {isActive ? <Pause size={28} /> : <Play size={28} />}
          <span>{isActive ? 'Pause' : 'Resume'}</span>
        </Button>
        
        <Button 
          variant={showConfirm ? 'danger' : 'primary'}
          onClick={() => {
            if (showConfirm) handleFinish();
            else setShowConfirm(true);
          }}
          className="flex flex-col items-center py-6 gap-2"
        >
          <Square size={28} fill="currentColor" />
          <span>{showConfirm ? 'Confirm End' : 'End Workout'}</span>
        </Button>
      </div>
      
      {showConfirm && (
        <button 
          onClick={() => setShowConfirm(false)}
          className="text-gray-500 text-sm text-center w-full py-2"
        >
          Cancel
        </button>
      )}
    </div>
  );
};
