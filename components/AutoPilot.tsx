import React, { useState, useEffect } from 'react';
import { Bot, Play, Pause, Clock, Activity, Terminal, AlertTriangle, Twitter } from 'lucide-react';
import { AutoPilotLog } from '../types';

interface AutoPilotProps {
  isRunning: boolean;
  logs: AutoPilotLog[];
  nextRunTime: number | null;
  onToggle: (enabled: boolean) => void;
  cycleCount: number;
}

export const AutoPilot: React.FC<AutoPilotProps> = ({ isRunning, logs, nextRunTime, onToggle, cycleCount }) => {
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
          <p className="text-gray-400 mb-8 text-sm">
            Continuously generate and prepare tweets based on real-time trends.
            <br/><br/>
            <span className="text-xs text-yellow-500/80 bg-yellow-500/10 px-2 py-1 rounded border border-yellow-500/20 flex items-start gap-2 mt-2">
              <AlertTriangle className="w-3 h-3 mt-0.5" />
              Note: Browser automation simulates the workflow. Real Twitter API posting requires a backend server for security.
            </span>
          </p>

          <div className="space-y-6">
            <div className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/5">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="font-mono text-sm text-gray-300">{isRunning ? 'SYSTEM ACTIVE' : 'SYSTEM STANDBY'}</span>
              </div>
              <button
                onClick={() => onToggle(!isRunning)}
                className={`px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${
                  isRunning 
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                    : 'bg-cyan-500 text-black hover:bg-cyan-400'
                }`}
              >
                {isRunning ? <><Pause className="w-4 h-4" /> STOP</> : <><Play className="w-4 h-4" /> START</>}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg text-center">
                <div className="text-gray-500 text-xs uppercase mb-1">Next Run</div>
                <div className="text-2xl font-mono font-bold text-cyan-400">{isRunning ? timeLeft : '--:--'}</div>
              </div>
              <div className="bg-white/5 p-4 rounded-lg text-center">
                <div className="text-gray-500 text-xs uppercase mb-1">Total Created</div>
                <div className="text-2xl font-mono font-bold text-purple-400">{cycleCount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Logs */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-white/10 flex flex-col h-[500px]">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-gray-400" /> System Logs
          </h3>
          
          <div className="flex-grow bg-black/60 rounded-lg p-4 font-mono text-sm overflow-y-auto space-y-2 border border-white/5 custom-scrollbar">
            {logs.length === 0 && (
              <div className="text-gray-600 italic text-center mt-20">Waiting for initialization...</div>
            )}
            {logs.map((log) => (
              <div key={log.id} className="flex gap-3 border-b border-white/5 pb-2 last:border-0">
                <span className="text-gray-600 whitespace-nowrap">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <div className="flex-grow">
                  <span className={`uppercase text-xs font-bold px-2 py-0.5 rounded mr-2 ${
                    log.status === 'success' ? 'bg-green-900 text-green-400' :
                    log.status === 'error' ? 'bg-red-900 text-red-400' :
                    'bg-yellow-900 text-yellow-400'
                  }`}>
                    {log.status}
                  </span>
                  <span className="text-gray-300">{log.action}</span>
                  {log.details && (
                    <div className="text-xs text-gray-500 mt-1 pl-2 border-l-2 border-gray-700">
                      {log.details}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview of "Posted" Content */}
      {logs.filter(l => l.status === 'success' && l.details.includes('Tweet')).length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
             <Twitter className="w-5 h-5 text-blue-400" /> Recently Queued for Twitter
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {logs
              .filter(l => l.status === 'success' && l.details.includes('Tweet'))
              .slice(0, 3)
              .map(log => (
                <div key={log.id} className="bg-white/5 p-4 rounded-lg border border-white/10 text-sm text-gray-300">
                  <p className="italic">"{log.details.split('"')[1] || 'Content generated'}"</p>
                  <div className="mt-2 text-xs text-gray-500 flex justify-between">
                     <span>Sent to Queue</span>
                     <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};