import React from 'react';
import { ART_STYLES, COLOR_PREFERENCES, MOODS } from '../constants';
import { Paintbrush, Palette, Sparkles, Layers, Zap } from 'lucide-react';
import { NFTConfig } from '../types';

interface CustomizerProps {
  config: NFTConfig;
  onChange: (key: keyof NFTConfig, value: string) => void;
}

export const Customizer: React.FC<CustomizerProps> = ({ config, onChange }) => {
  const handleNeonQuickSelect = () => {
    const randomStyle = ART_STYLES[Math.floor(Math.random() * ART_STYLES.length)];
    const randomMood = MOODS[Math.floor(Math.random() * MOODS.length)];
    
    onChange('artStyle', randomStyle);
    onChange('colorPreference', 'Neon');
    onChange('mood', randomMood);
    onChange('additionalElements', 'Glowing neon accents, futuristic lighting, high contrast');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Customize Your Art</h2>
        <p className="text-gray-400">Define the aesthetic of your NFT collection.</p>
        
        <div className="pt-4">
          <button
            onClick={handleNeonQuickSelect}
            className="mx-auto relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#39ff14] text-black font-bold text-sm hover:bg-[#32d911] transition-all shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:-translate-y-1 group z-10"
          >
            <Zap className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />
            <span>Neon Quick Select</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Art Style */}
        <div className="glass-panel p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-2 text-purple-300 mb-2">
            <Paintbrush className="w-5 h-5" />
            <label className="font-bold">Art Style</label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {ART_STYLES.map(style => (
              <button
                key={style}
                onClick={() => onChange('artStyle', style)}
                className={`p-3 text-sm rounded-lg border text-left transition-all ${
                  config.artStyle === style
                    ? 'bg-purple-600/30 border-purple-500 text-white'
                    : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-gray-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {/* Colors */}
          <div className="glass-panel p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-pink-300 mb-2">
              <Palette className="w-5 h-5" />
              <label className="font-bold">Color Palette</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {COLOR_PREFERENCES.map(color => (
                <button
                  key={color}
                  onClick={() => onChange('colorPreference', color)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all ${
                    config.colorPreference === color
                      ? 'bg-pink-600/30 border-pink-500 text-white'
                      : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Mood */}
          <div className="glass-panel p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-blue-300 mb-2">
              <Sparkles className="w-5 h-5" />
              <label className="font-bold">Mood</label>
            </div>
            <select 
              value={config.mood}
              onChange={(e) => onChange('mood', e.target.value)}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="" disabled>Select a mood</option>
              {MOODS.map(mood => (
                <option key={mood} value={mood}>{mood}</option>
              ))}
            </select>
          </div>

          {/* Additional Elements */}
          <div className="glass-panel p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-yellow-300 mb-2">
              <Layers className="w-5 h-5" />
              <label className="font-bold">Additional Elements</label>
            </div>
            <textarea
              value={config.additionalElements}
              onChange={(e) => onChange('additionalElements', e.target.value)}
              placeholder="E.g., floating geometric shapes, binary code rain, retro textures..."
              className="w-full bg-[#1a1a24] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 h-24 resize-none placeholder-gray-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};