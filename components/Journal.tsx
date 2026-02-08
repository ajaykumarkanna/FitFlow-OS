import React, { useState } from 'react';
import { Button } from './ui/Button';
import { JournalEntry } from '../types';
import { Save, Tag } from 'lucide-react';

interface JournalProps {
  onSave: (entry: JournalEntry) => void;
}

export const Journal: React.FC<JournalProps> = ({ onSave }) => {
  const [text, setText] = useState('');
  const [mood, setMood] = useState<JournalEntry['mood']>('good');
  
  const moods: { value: JournalEntry['mood'], emoji: string, label: string }[] = [
    { value: 'great', emoji: '🤩', label: 'Great' },
    { value: 'good', emoji: '🙂', label: 'Good' },
    { value: 'neutral', emoji: '😐', label: 'Okay' },
    { value: 'bad', emoji: '😫', label: 'Bad' },
    { value: 'awful', emoji: '😡', label: 'Awful' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const entry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      text,
      mood,
      tags: [] // Implement tagging logic if needed
    };
    onSave(entry);
    setText('');
    alert('Journal entry saved!');
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-6">Quick Log</h2>
      
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6">
        <div className="bg-fitness-card p-4 rounded-2xl border border-gray-800">
          <label className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-3 block">How do you feel?</label>
          <div className="flex justify-between">
            {moods.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMood(m.value)}
                className={`flex flex-col items-center gap-1 transition-all p-2 rounded-lg ${mood === m.value ? 'bg-gray-700 scale-110' : 'opacity-60 hover:opacity-100'}`}
              >
                <span className="text-3xl">{m.emoji}</span>
                <span className="text-[10px] text-gray-300">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-fitness-card p-4 rounded-2xl border border-gray-800 flex flex-col">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="How was the workout? What did you eat? Any pain?"
            className="w-full h-full bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none text-base leading-relaxed"
          />
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
            <button type="button" className="text-fitness-secondary flex items-center gap-1 text-sm font-medium">
              <Tag size={16} /> Add Tags
            </button>
            <span className="text-gray-600 text-xs">{text.length} chars</span>
          </div>
        </div>

        <Button type="submit" fullWidth disabled={!text.trim()}>
          <Save size={20} /> Save Entry
        </Button>
      </form>
    </div>
  );
};
