import React, { useState } from 'react';
import { GeneratedNFT } from '../types';
import { Copy, Download, Twitter, Instagram, Linkedin, MessageSquare, Hash, TrendingUp, Video, Map, ShieldCheck, CheckCircle2, Save } from 'lucide-react';

interface ResultDisplayProps {
  result: GeneratedNFT;
  onReset: () => void;
  onSave: () => void;
  isSaved: boolean;
}

type TabType = 'concept' | 'utility' | 'social' | 'strategy';
type SocialPlatform = 'twitter' | 'instagram' | 'linkedin' | 'discord' | 'tiktok';

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset, onSave, isSaved }) => {
  const [activeTab, setActiveTab] = useState<TabType>('concept');
  const [socialPlatform, setSocialPlatform] = useState<SocialPlatform>('twitter');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const renderTabButton = (id: TabType, label: string, icon: React.ReactNode, colorClass: string) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-4 text-sm font-medium transition-all border-b-2 flex items-center justify-center gap-2 ${
        activeTab === id 
          ? `bg-white/5 ${colorClass} border-current` 
          : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Image & Quick Actions */}
        <div className="lg:w-2/5 space-y-6">
          <div className="glass-panel p-2 rounded-2xl border-2 border-purple-500/30 shadow-2xl shadow-purple-900/20 sticky top-24">
            {result.imageUrl ? (
              <div className="relative group overflow-hidden rounded-xl aspect-square bg-black">
                <img 
                  src={result.imageUrl} 
                  alt={result.concept.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                   <h3 className="text-white font-bold text-xl mb-2">{result.concept.title}</h3>
                </div>
              </div>
            ) : (
              <div className="aspect-square bg-gray-800 rounded-xl flex items-center justify-center text-gray-500 flex-col gap-2 text-center p-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-2">
                  <Hash className="w-6 h-6" />
                </div>
                <p className="font-bold text-white">No Image Generated</p>
                <p className="text-xs">Text-only Concept / Prompt</p>
              </div>
            )}
            
            <div className="mt-4 px-2 pb-2 space-y-3">
              <div className="flex flex-wrap gap-2">
                 {result.concept.rarityElements.slice(0, 3).map((rare, i) => (
                   <span key={i} className="px-2 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs rounded-md flex items-center gap-1">
                     <ShieldCheck className="w-3 h-3" /> {rare}
                   </span>
                 ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button 
                  onClick={() => {
                    if (result.imageUrl) {
                      const link = document.createElement('a');
                      link.href = result.imageUrl;
                      link.download = `${result.concept.title.replace(/\s+/g, '-')}.png`;
                      link.click();
                    }
                  }}
                  disabled={!result.imageUrl}
                  className="bg-white text-black px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                
                <button
                  onClick={onSave}
                  disabled={isSaved}
                  className={`px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors border ${
                    isSaved 
                      ? 'bg-green-500/20 border-green-500/50 text-green-400 cursor-default'
                      : 'bg-purple-600 hover:bg-purple-500 border-purple-500 text-white'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Saved
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Save Gallery
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Content */}
        <div className="lg:w-3/5">
          <div className="glass-panel rounded-xl overflow-hidden flex flex-col min-h-[800px] border border-white/10">
            
            {/* Tabs */}
            <div className="flex border-b border-white/10 overflow-x-auto">
              {renderTabButton('concept', 'Concept', <TrendingUp className="w-4 h-4" />, 'text-purple-400')}
              {renderTabButton('utility', 'Roadmap & Utility', <Map className="w-4 h-4" />, 'text-green-400')}
              {renderTabButton('social', 'Social Kit', <MessageSquare className="w-4 h-4" />, 'text-pink-400')}
              {renderTabButton('strategy', 'Growth', <Hash className="w-4 h-4" />, 'text-blue-400')}
            </div>

            <div className="p-6 flex-grow">
              {/* CONCEPT TAB */}
              {activeTab === 'concept' && (
                <div className="space-y-8 animate-fadeIn">
                  <div>
                    <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-white">
                      {result.concept.title}
                    </h1>
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                       <h3 className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-3">Narrative & Story</h3>
                       <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{result.concept.story}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-3">Visual Description (Prompt)</h3>
                    <div className="bg-black/40 p-4 rounded-lg border border-white/5 text-sm text-gray-400 font-mono relative group">
                      {result.concept.visualDescription}
                      <button 
                        onClick={() => copyToClipboard(result.concept.visualDescription)}
                        className="absolute top-2 right-2 p-2 bg-white/10 rounded hover:bg-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="text-gray-500 text-xs mb-1">Art Style</div>
                      <div className="text-white font-medium">{result.concept.style}</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl">
                      <div className="text-gray-500 text-xs mb-1">Resolution</div>
                      <div className="text-white font-medium">4096 x 4096px (Upscaled)</div>
                    </div>
                  </div>
                </div>
              )}

              {/* UTILITY & ROADMAP TAB */}
              {activeTab === 'utility' && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="bg-green-900/10 border border-green-500/20 rounded-xl p-6">
                    <h3 className="text-green-400 font-bold text-lg mb-4 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5" /> Holder Utility & Benefits
                    </h3>
                    <ul className="space-y-3">
                      {result.concept.utility.map((util, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{util}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                      <Map className="w-5 h-5 text-purple-400" /> Project Roadmap
                    </h3>
                    <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-0.5 before:bg-white/10">
                      {result.concept.roadmap.map((phase, i) => (
                        <div key={i} className="relative flex gap-6">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1e1e28] border-2 border-purple-500/50 flex items-center justify-center z-10 text-xs font-bold text-purple-400">
                            {i + 1}
                          </div>
                          <div className="bg-white/5 p-5 rounded-xl border border-white/5 flex-grow">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-white">{phase.title}</h4>
                              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">{phase.phase}</span>
                            </div>
                            <p className="text-sm text-gray-400">{phase.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SOCIAL KIT TAB */}
              {activeTab === 'social' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {[
                      { id: 'twitter', icon: <Twitter className="w-4 h-4" />, label: 'X / Twitter' },
                      { id: 'instagram', icon: <Instagram className="w-4 h-4" />, label: 'Instagram' },
                      { id: 'tiktok', icon: <Video className="w-4 h-4" />, label: 'TikTok' },
                      { id: 'linkedin', icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                      { id: 'discord', icon: <MessageSquare className="w-4 h-4" />, label: 'Discord' },
                    ].map((p) => (
                      <button 
                        key={p.id}
                        onClick={() => setSocialPlatform(p.id as SocialPlatform)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                          socialPlatform === p.id 
                            ? 'bg-white/10 text-white ring-1 ring-white/20' 
                            : 'text-gray-400 hover:bg-white/5'
                        }`}
                      >
                        {p.icon} {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#16161d] border border-white/10 rounded-xl p-6 relative min-h-[400px]">
                    
                    {socialPlatform === 'twitter' && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Thread Preview</span>
                          <button onClick={() => copyToClipboard(result.concept.socialMedia.twitterThread.join('\n\n'))} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"><Copy className="w-3 h-3"/> Copy Thread</button>
                        </div>
                        {result.concept.socialMedia.twitterThread.map((tweet, i) => (
                          <div key={i} className="flex gap-3 border-b border-white/5 pb-4 last:border-0">
                             <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0"></div>
                             <div className="space-y-1">
                               <div className="flex items-center gap-2">
                                 <div className="h-3 w-24 bg-gray-700 rounded"></div>
                                 <div className="h-3 w-12 bg-gray-800 rounded"></div>
                               </div>
                               <p className="text-sm text-gray-300 whitespace-pre-wrap">{tweet}</p>
                             </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {socialPlatform === 'instagram' && (
                      <div className="space-y-2">
                         <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Caption & Tags</span>
                          <button onClick={() => copyToClipboard(result.concept.socialMedia.instagramCaption)} className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1"><Copy className="w-3 h-3"/> Copy</button>
                        </div>
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans">{result.concept.socialMedia.instagramCaption}</pre>
                      </div>
                    )}
                    
                    {socialPlatform === 'tiktok' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Video Script</span>
                          <button onClick={() => copyToClipboard(result.concept.socialMedia.tiktokScript)} className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"><Copy className="w-3 h-3"/> Copy Script</button>
                        </div>
                        <div className="bg-black/30 p-4 rounded-lg border border-white/5 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                          {result.concept.socialMedia.tiktokScript}
                        </div>
                      </div>
                    )}

                    {(socialPlatform === 'linkedin' || socialPlatform === 'discord') && (
                       <div className="space-y-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Post Content</span>
                          <button 
                            onClick={() => copyToClipboard(socialPlatform === 'linkedin' ? result.concept.socialMedia.linkedinPost : result.concept.socialMedia.discordAnnouncement)} 
                            className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                          >
                            <Copy className="w-3 h-3"/> Copy
                          </button>
                        </div>
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans">
                          {socialPlatform === 'linkedin' ? result.concept.socialMedia.linkedinPost : result.concept.socialMedia.discordAnnouncement}
                        </pre>
                       </div>
                    )}

                  </div>
                </div>
              )}

              {/* STRATEGY TAB */}
              {activeTab === 'strategy' && (
                <div className="space-y-8 animate-fadeIn">
                  <div>
                    <h3 className="text-blue-400 text-sm font-bold flex items-center gap-2 mb-4">
                      <TrendingUp className="w-4 h-4" /> Success Metrics (KPIs)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {result.concept.successMetrics.map((metric, i) => (
                        <div key={i} className="bg-blue-900/10 border border-blue-500/20 p-3 rounded-lg text-sm text-blue-200 flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <h3 className="text-purple-400 text-sm font-bold flex items-center gap-2 mb-3">
                          <Hash className="w-4 h-4" /> Primary Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {result.concept.hashtags.primary.map(tag => (
                            <span key={tag} className="text-xs bg-purple-500/10 text-purple-300 px-2 py-1 rounded-md">{tag}</span>
                          ))}
                        </div>
                     </div>
                     <div>
                        <h3 className="text-pink-400 text-sm font-bold flex items-center gap-2 mb-3">
                          <Hash className="w-4 h-4" /> Niche & Trending
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {[...result.concept.hashtags.trending, ...result.concept.hashtags.niche].map(tag => (
                            <span key={tag} className="text-xs bg-pink-500/10 text-pink-300 px-2 py-1 rounded-md">{tag}</span>
                          ))}
                        </div>
                     </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <h3 className="text-yellow-400 text-sm font-bold mb-4">Marketing Tips</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {result.concept.marketingTips.map((tip, i) => (
                        <div key={i} className="text-sm text-gray-400 bg-white/5 p-3 rounded-lg border border-white/5">
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={onReset}
          className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold border border-white/10 transition-all hover:scale-105"
        >
          Start New Collection
        </button>
      </div>
    </div>
  );
};