
import React, { useState } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import GovSchemes from './components/GovSchemes';
import ImageAnalysis from './components/ImageAnalysis';
import VoiceInterface from './components/VoiceInterface';
import { AppMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.Chat);

  const renderContent = () => {
    switch (mode) {
      case AppMode.Chat:
        return <ChatWindow />;
      case AppMode.Schemes:
        return <GovSchemes />;
      case AppMode.ImageAnalysis:
        return <ImageAnalysis />;
      case AppMode.Voice:
        return <VoiceInterface />;
      default:
        return <ChatWindow />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header currentMode={mode} setMode={setMode} />
      
      <main className="flex-1 container mx-auto px-4 py-6 md:py-10">
        {renderContent()}
      </main>

      {/* Mobile persistent CTA if needed */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        {mode !== AppMode.Chat && (
          <button 
            onClick={() => setMode(AppMode.Chat)}
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-green-700 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </button>
        )}
      </div>

      <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-1">
            Made for Indian Farmers with <span className="text-red-500">❤️</span> by KrishiSahay AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
