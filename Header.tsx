
import React from 'react';
import { Leaf, MessageSquare, Mic, Image as ImageIcon, Info } from 'lucide-react';
import { AppMode } from '../types';

interface HeaderProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
}

const Header: React.FC<HeaderProps> = ({ currentMode, setMode }) => {
  return (
    <header className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setMode(AppMode.Chat)}>
          <div className="bg-white p-1.5 rounded-full">
            <Leaf className="text-green-700 w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">KrishiSahay</h1>
        </div>
        
        <nav className="flex items-center gap-2 bg-green-800/50 p-1 rounded-xl">
          <button 
            onClick={() => setMode(AppMode.Chat)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${currentMode === AppMode.Chat ? 'bg-white text-green-800 shadow-sm' : 'hover:bg-green-600/50 text-green-100'}`}
          >
            <MessageSquare size={18} />
            <span className="hidden sm:inline font-medium">Chat</span>
          </button>
          
          <button 
            onClick={() => setMode(AppMode.Voice)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${currentMode === AppMode.Voice ? 'bg-white text-green-800 shadow-sm' : 'hover:bg-green-600/50 text-green-100'}`}
          >
            <Mic size={18} />
            <span className="hidden sm:inline font-medium">Voice</span>
          </button>
          
          <button 
            onClick={() => setMode(AppMode.ImageAnalysis)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${currentMode === AppMode.ImageAnalysis ? 'bg-white text-green-800 shadow-sm' : 'hover:bg-green-600/50 text-green-100'}`}
          >
            <ImageIcon size={18} />
            <span className="hidden sm:inline font-medium">Identify</span>
          </button>
          
          <button 
            onClick={() => setMode(AppMode.Schemes)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${currentMode === AppMode.Schemes ? 'bg-white text-green-800 shadow-sm' : 'hover:bg-green-600/50 text-green-100'}`}
          >
            <Info size={18} />
            <span className="hidden sm:inline font-medium">Schemes</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
