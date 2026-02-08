import React, { useState, useRef } from 'react';
import { AppLink } from '../types';
import { ExternalLink, Camera, Music, Dumbbell, Brain, MessageSquare, Edit2, X, Check } from 'lucide-react';

interface AppLauncherProps {
  links: AppLink[];
  onUpdateLink: (id: string, url: string, name: string) => void;
}

export const AppLauncher: React.FC<AppLauncherProps> = ({ links, onUpdateLink }) => {
  const [editingLink, setEditingLink] = useState<AppLink | null>(null);
  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  
  const timerRef = useRef<any>(null);
  const isLongPress = useRef(false);

  const getIcon = (id: string) => {
    switch (id) {
      case 'hevy': return <Dumbbell size={24} />;
      case 'spotify': return <Music size={24} />;
      case 'notion': return <Brain size={24} />;
      case 'chatgpt': return <MessageSquare size={24} />;
      case 'instagram': return <Camera size={24} />;
      default: return <ExternalLink size={24} />;
    }
  };

  const handleTouchStart = (link: AppLink) => {
    isLongPress.current = false;
    timerRef.current = setTimeout(() => {
      isLongPress.current = true;
      startEditing(link);
    }, 600);
  };

  const handleTouchEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleContextMenu = (e: React.MouseEvent, link: AppLink) => {
    e.preventDefault();
    startEditing(link);
  };

  const startEditing = (link: AppLink) => {
    setEditingLink(link);
    setFormName(link.name);
    setFormUrl(link.url);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const saveEdit = () => {
    if (editingLink) {
      onUpdateLink(editingLink.id, formUrl, formName);
      setEditingLink(null);
    }
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {links.map((link) => (
          <div
            key={link.id}
            className={`relative flex flex-col items-center justify-center p-3 rounded-2xl ${link.color} text-white shadow-lg hover:opacity-90 transition-all aspect-square cursor-pointer active:scale-95 select-none`}
            onContextMenu={(e) => handleContextMenu(e, link)}
            onTouchStart={() => handleTouchStart(link)}
            onTouchEnd={handleTouchEnd}
            onMouseDown={() => handleTouchStart(link)}
            onMouseUp={handleTouchEnd}
            onMouseLeave={handleTouchEnd}
            onClick={(e) => {
              if (!isLongPress.current) {
                window.open(link.url, '_blank');
              }
            }}
          >
            <div className="mb-1 pointer-events-none">
              {getIcon(link.id)}
            </div>
            <span className="text-xs font-semibold pointer-events-none">{link.name}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-[10px] text-gray-600 mb-4">
        Long press on an app to edit link
      </p>

      {/* Edit Modal */}
      {editingLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
           <div className="bg-fitness-card w-full max-w-sm rounded-2xl p-5 border border-gray-700 shadow-2xl">
              <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Edit2 size={18} className="text-fitness-primary"/> 
                      Edit Shortcut
                  </h3>
                  <button onClick={() => setEditingLink(null)} className="text-gray-400 hover:text-white">
                      <X size={24} />
                  </button>
              </div>
              
              <div className="space-y-4">
                  <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Name</label>
                      <input 
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-fitness-primary focus:outline-none"
                        placeholder="App Name"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">URL / Deep Link</label>
                      <input 
                        value={formUrl}
                        onChange={(e) => setFormUrl(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-fitness-primary focus:outline-none font-mono text-sm"
                        placeholder="https:// or app://"
                      />
                  </div>
                  
                  <div className="pt-2 flex gap-3">
                      <button 
                        onClick={() => setEditingLink(null)}
                        className="flex-1 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-800 transition-colors"
                      >
                          Cancel
                      </button>
                      <button 
                        onClick={saveEdit}
                        className="flex-1 bg-fitness-primary text-black py-3 rounded-xl font-bold hover:bg-lime-400 transition-colors flex items-center justify-center gap-2"
                      >
                          <Check size={18} /> Save
                      </button>
                  </div>
              </div>
           </div>
        </div>
      )}
    </>
  );
};