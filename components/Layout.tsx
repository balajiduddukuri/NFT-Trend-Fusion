import React from 'react';
import { Github, Hexagon, Zap, LayoutGrid, PlusCircle, Bot } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: 'generator' | 'gallery' | 'autopilot';
  onNavigate: (view: 'generator' | 'gallery' | 'autopilot') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f13] text-white overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] w-[30%] h-[30%] bg-pink-900/10 rounded-full blur-[100px] transform -translate-x-1/2" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#0f0f13]/80 backdrop-blur-md sticky top-0">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('generator')}
          >
            <div className="relative">
              <Hexagon className="w-8 h-8 text-purple-500 fill-purple-500/20" />
              <Zap className="w-4 h-4 text-yellow-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 font-['Space_Grotesk']">
              TrendFusion
            </span>
          </div>
          
          <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/5">
            <button
              onClick={() => onNavigate('generator')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'generator' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Generator</span>
            </button>
            <button
              onClick={() => onNavigate('gallery')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'gallery' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Gallery</span>
            </button>
            <button
              onClick={() => onNavigate('autopilot')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentView === 'autopilot' 
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span className="hidden sm:inline">Auto-Pilot</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 bg-[#0f0f13]">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2025 TrendFusion AI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};