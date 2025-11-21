import React, { useState, useEffect } from 'react';
import { Bot, Play, Pause, Terminal, AlertTriangle, Copy, Sparkles, Download, Image as ImageIcon } from 'lucide-react';
import { AutoPilotLog } from '../types';

interface AutoPilotProps {
  isRunning: boolean;
  logs: AutoPilotLog[];
  nextRunTime: number | null;
  onToggle: (enabled: boolean) => void;
  onToggleImageGen: (enabled: boolean) => void;
  imageGenEnabled: boolean;
  cycleCount: number;
}

export const AutoPilot: React.FC<AutoPilotProps> = ({ 
  isRunning, 
  logs, 
  nextRunTime, 
  onToggle, 
  onToggleImageGen,
  imageGenEnabled,
  cycleCount 
}) => {
  const [timeLeft, setTimeLeft] = useState<string>('00:00');

  useEffect(() => {
    if (!nextRunTime || !isRunning) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, nextRunTime - now);
      
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      
      setTimeLeft(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [nextRunTime, isRunning]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleDownloadPrompts = () => {
    const successLogs = logs.filter(l => l.status === 'success' && l.action === 'Prompt Generated');
    if (successLogs.length === 0) return;

    const textContent = successLogs.map(l => {
        return `[${new Date(l.timestamp).toLocaleString()}]\nPROMPT:\n${l.details}\n${'-'.repeat(50)}\n`;
    }).join('\n');

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trendfusion_prompts_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Control Panel */}
        <div className="glass-panel p-6 rounded-xl border border-cyan-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Bot className="w-32 h-32" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Bot className="w-6 h-6 text-cyan-400" /> Auto-Pilot
          </h2>
          <p className="text-gray-400 mb-6 text-sm">
            Continuously generate high-value prompts based on real-time trends.
          </p>

          <div className="space-y-6">
             {/* Toggle Image Gen */}
            <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <ImageIcon className="w-4 h-4 text-purple-400" />
                <span>Generate Images</span>
              </div>
              <button 
                onClick={() => onToggleImageGen(!imageGenEnabled)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${imageGenEnabled ? 'bg-purple-500' : 'bg-gray-700'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transform transition-transform duration-300 ${imageGenEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/5">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="font-mono text-sm text-gray-300">{isRunning ? 'GENERATING' : 'STANDBY'}</span>
              </div>
              <button
                onClick={() => onToggle(!isRunning)}
                className={`px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${
                  isRunning 
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                    : 'bg-cyan-500 text-black hover:bg-cyan-400'
                }`}
              >
                {isRunning ? <><Pause className="w-4 h-4" /> PAUSE</> : <><Play className="w-4 h-4" /> RUN</>}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg text-center">
                <div className="text-gray-500 text-xs uppercase mb-1">Next Run</div>
                <div className="text-2xl font-mono font-bold text-cyan-400">{isRunning ? timeLeft : '--:--'}</div>
              </div>
              <div className="bg-white/5 p-4 rounded-lg text-center">
                <div className="text-gray-500 text-xs uppercase mb-1">Total Runs</div>
                <div className="text-2xl font-mono font-bold text-purple-400">{cycleCount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Logs */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-white/10 flex flex-col h-[500px]">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-gray-400" /> Live Activity
          </h3>
          
          <div className="flex-grow bg-black/60 rounded-lg p-4 font-mono text-sm overflow-y-auto space-y-2 border border-white/5 custom-scrollbar">
            {logs.length === 0 && (
              <div className="text-gray-600 italic text-center mt-20">Waiting for initialization...</div>
            )}
            {logs.map((log) => (
              <div key={log.id} className="flex gap-3 border-b border-white/5 pb-2 last:border-0">
                <span className="text-gray-600 whitespace-nowrap">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <div className="flex-grow overflow-hidden">
                  <span className={`uppercase text-xs font-bold px-2 py-0.5 rounded mr-2 ${
                    log.status === 'success' ? 'bg-green-900 text-green-400' :
                    log.status === 'error' ? 'bg-red-900 text-red-400' :
                    'bg-yellow-900 text-yellow-400'
                  }`}>
                    {log.status}
                  </span>
                  <span className="text-gray-300">{log.action}</span>
                  {log.details && !log.details.includes('Prompt Generated') && (
                    <div className="text-xs text-gray-500 mt-1 pl-2 border-l-2 border-gray-700 truncate">
                      {log.details}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prompts Display */}
      {logs.filter(l => l.status === 'success' && l.action === 'Prompt Generated').length > 0 && (
        <div className="mt-8 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2 text-purple-400">
               <Sparkles className="w-5 h-5" /> Recently Generated Prompts
            </h3>
            <button
              onClick={handleDownloadPrompts}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors text-gray-300 hover:text-white"
            >
              <Download className="w-4 h-4" /> Save All to .txt
            </button>
          </div>
          
          <div className="space-y-4">
            {logs
              .filter(l => l.status === 'success' && l.action === 'Prompt Generated')
              .slice(0, 5)
              .map(log => (
                <div key={log.id} className="bg-white/5 p-5 rounded-lg border border-white/10 text-sm text-gray-300 relative group transition-all hover:bg-white/10 hover:border-purple-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-mono text-xs text-purple-400">GENERATED AT {new Date(log.timestamp).toLocaleTimeString()}</div>
                    <div className="text-xs text-gray-500">Midjourney / Dall-E Ready</div>
                  </div>
                  <p className="font-mono whitespace-pre-wrap pr-12 text-gray-200 leading-relaxed">{log.details}</p>
                  <button 
                    onClick={() => copyToClipboard(log.details)}
                    className="absolute top-4 right-4 p-2 bg-purple-600 hover:bg-purple-500 text-white rounded-md transition-all shadow-lg hover:scale-105"
                    title="Copy Prompt"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};