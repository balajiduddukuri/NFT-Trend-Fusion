import React from 'react';
import { Category, TrendingTopic } from '../types';
import { CheckCircle2, Circle, TrendingUp, RefreshCw, Dice5 } from 'lucide-react';

interface TrendSelectorProps {
  categories: Category[];
  selectedTopics: TrendingTopic[];
  onToggleTopic: (topic: TrendingTopic) => void;
  onRandomSelect: () => void;
  loading: boolean;
}

export const TrendSelector: React.FC<TrendSelectorProps> = ({ 
  categories, 
  selectedTopics, 
  onToggleTopic,
  onRandomSelect,
  loading
}) => {
  const isSelected = (id: string) => selectedTopics.some(t => t.id === id);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <RefreshCw className="w-12 h-12 text-purple-500 animate-spin" />
        <p className="text-gray-400 text-lg animate-pulse">Scanning global trends...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Select Trending Topics</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Choose up to 3 topics to fuse into your unique NFT artwork. We've identified these trends just for you.
        </p>

        <div className="pt-4">
          <button
            onClick={onRandomSelect}
            className="mx-auto relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium text-sm transition-all hover:scale-105 group"
            title="Randomly select 3 topics"
          >
            <Dice5 className="w-4 h-4 text-purple-400 group-hover:rotate-180 transition-transform duration-500" />
            <span>Surprise Me (Random 3)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <div key={category.name} className="glass-panel rounded-xl p-5 border border-white/5">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-lg text-purple-100">{category.name}</h3>
            </div>
            <div className="space-y-3">
              {category.topics.map((topic) => {
                const active = isSelected(topic.id);
                const disabled = !active && selectedTopics.length >= 3;
                
                return (
                  <button
                    key={topic.id}
                    onClick={() => !disabled && onToggleTopic(topic)}
                    disabled={disabled}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-start justify-between group ${
                      active 
                        ? 'bg-purple-600/20 border border-purple-500/50' 
                        : disabled
                          ? 'opacity-50 cursor-not-allowed bg-white/5'
                          : 'bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className={`font-medium ${active ? 'text-purple-300' : 'text-gray-200'}`}>
                        {topic.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{topic.context}</div>
                    </div>
                    <div className={`mt-1 ${active ? 'text-purple-400' : 'text-gray-600 group-hover:text-gray-400'}`}>
                      {active ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-6 flex justify-center pointer-events-none">
        <div className="glass-panel rounded-full px-6 py-2 text-sm font-medium text-purple-200 shadow-lg pointer-events-auto">
          {selectedTopics.length}/3 Topics Selected
        </div>
      </div>
    </div>
  );
};