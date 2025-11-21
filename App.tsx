import React, { useState, useEffect, useRef } from 'react';
import { Layout } from './components/Layout';
import { TrendSelector } from './components/TrendSelector';
import { Customizer } from './components/Customizer';
import { ResultDisplay } from './components/ResultDisplay';
import { Gallery } from './components/Gallery';
import { AutoPilot } from './components/AutoPilot';
import { fetchTrendingTopics, generateNFTConcept, generateNFTImage } from './services/geminiService';
import { AppState, Category, NFTConfig, TrendingTopic, GeneratedNFT, AutoPilotLog } from './types';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { ART_STYLES, MOODS } from './constants';

const DEFAULT_CONFIG: NFTConfig = {
  selectedTopics: [],
  artStyle: 'Cyberpunk/Futuristic',
  colorPreference: 'Vibrant',
  mood: 'Energetic',
  additionalElements: ''
};

const AUTO_PILOT_INTERVAL_MS = 60000; // 1 minute for demo purposes

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.LOADING_TRENDS);
  const [categories, setCategories] = useState<Category[]>([]);
  const [nftConfig, setNftConfig] = useState<NFTConfig>(DEFAULT_CONFIG);
  const [generatedResult, setGeneratedResult] = useState<GeneratedNFT | null>(null);
  const [loadingText, setLoadingText] = useState<string>("");
  
  const [gallery, setGallery] = useState<GeneratedNFT[]>([]);
  const [currentView, setCurrentView] = useState<'generator' | 'gallery' | 'autopilot'>('generator');

  // Auto Pilot State
  const [isAutoPilotRunning, setIsAutoPilotRunning] = useState(false);
  
  // Initialize from localStorage
  const [imageGenEnabled, setImageGenEnabled] = useState(() => {
    const saved = localStorage.getItem('trendfusion_autopilot_image_gen');
    return saved === 'true';
  });

  // Ref to track current value for the async loop
  const imageGenEnabledRef = useRef(imageGenEnabled);

  const [autoPilotLogs, setAutoPilotLogs] = useState<AutoPilotLog[]>([]);
  const [nextAutoPilotRun, setNextAutoPilotRun] = useState<number | null>(null);
  const [autoPilotCount, setAutoPilotCount] = useState(0);

  // Load gallery from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('trendfusion_gallery');
    if (saved) {
      try {
        setGallery(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse gallery", e);
      }
    }
  }, []);

  // Save gallery to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('trendfusion_gallery', JSON.stringify(gallery));
    } catch (e) {
      console.error("LocalStorage full or error", e);
    }
  }, [gallery]);

  // Load AutoPilot logs from localStorage
  useEffect(() => {
    const savedLogs = localStorage.getItem('trendfusion_autopilot_logs');
    if (savedLogs) {
      try {
        const parsed = JSON.parse(savedLogs);
        setAutoPilotLogs(parsed);
        const count = parsed.filter((l: AutoPilotLog) => l.action === 'Prompt Generated').length;
        setAutoPilotCount(count);
      } catch (e) {
        console.error("Failed to parse autopilot logs", e);
      }
    }
  }, []);

  // Save AutoPilot logs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('trendfusion_autopilot_logs', JSON.stringify(autoPilotLogs));
    } catch (e) {
      console.error("LocalStorage full or error saving logs", e);
    }
  }, [autoPilotLogs]);

  // Sync imageGenEnabled to Ref and LocalStorage
  useEffect(() => {
    imageGenEnabledRef.current = imageGenEnabled;
    localStorage.setItem('trendfusion_autopilot_image_gen', String(imageGenEnabled));
  }, [imageGenEnabled]);

  // Initial Data Load
  useEffect(() => {
    const loadTrends = async () => {
      const trends = await fetchTrendingTopics();
      setCategories(trends);
      if (appState === AppState.LOADING_TRENDS) {
        setAppState(AppState.SELECT_TOPICS);
      }
    };
    loadTrends();
  }, [appState]);

  // Auto Pilot Logic
  useEffect(() => {
    if (isAutoPilotRunning) {
      // Schedule next run if not already running
      if (!nextAutoPilotRun) {
         const nextTime = Date.now() + 1000; // Start almost immediately
         setNextAutoPilotRun(nextTime);
         addLog('System started. Initializing prompt generator...', 'pending');
      }

      const checkTimer = setInterval(() => {
        if (nextAutoPilotRun && Date.now() >= nextAutoPilotRun) {
           runAutoPilotCycle();
        }
      }, 1000);

      return () => clearInterval(checkTimer);
    } else {
      setNextAutoPilotRun(null);
    }
  }, [isAutoPilotRunning, nextAutoPilotRun, categories]);

  const addLog = (action: string, status: 'success' | 'pending' | 'error', details: string = '') => {
    const log: AutoPilotLog = {
      id: Date.now().toString() + Math.random(),
      timestamp: Date.now(),
      action,
      status,
      details
    };
    setAutoPilotLogs(prev => [log, ...prev]);
  };

  const runAutoPilotCycle = async () => {
    // Reset timer immediately to prevent double firing
    const nextTime = Date.now() + AUTO_PILOT_INTERVAL_MS;
    setNextAutoPilotRun(nextTime);

    try {
      addLog('Starting Cycle', 'pending', `Cycle #${autoPilotCount + 1}`);

      // 1. Select Random Topics
      addLog('Analyzing trends...', 'pending');
      const allTopics = categories.flatMap(c => c.topics);
      if (allTopics.length === 0) throw new Error("No topics available");
      
      const shuffledTopics = [...allTopics].sort(() => 0.5 - Math.random()).slice(0, 3);
      const randomStyle = ART_STYLES[Math.floor(Math.random() * ART_STYLES.length)];
      
      const autoConfig: NFTConfig = {
        selectedTopics: shuffledTopics,
        artStyle: randomStyle,
        colorPreference: 'Vibrant',
        mood: MOODS[Math.floor(Math.random() * MOODS.length)],
        additionalElements: 'Optimized for social media impact'
      };
      
      // 2. Generate Concept
      addLog('Constructing Prompt...', 'pending');
      const concept = await generateNFTConcept(autoConfig);

      // 3. Generate Image (Optional)
      let imageUrl: string | null = null;
      if (imageGenEnabledRef.current) {
        addLog('Generating Image...', 'pending');
        try {
          imageUrl = await generateNFTImage(concept.visualDescription, autoConfig.artStyle);
          addLog('Image Created', 'success', 'Saved to gallery');
        } catch (err) {
          addLog('Image Gen Failed', 'error', 'Continuing with text only...');
        }
      }

      // 4. Log Prompt
      addLog('Prompt Generated', 'success', concept.visualDescription);

      // 5. Save to Gallery
      const newNFT: GeneratedNFT = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        concept,
        imageUrl
      };
      setGallery(prev => [newNFT, ...prev]);
      
      setAutoPilotCount(prev => prev + 1);
      
    } catch (error) {
      console.error(error);
      addLog('Cycle Failed', 'error', error instanceof Error ? error.message : 'Unknown error');
    }
  };

  const handleTopicToggle = (topic: TrendingTopic) => {
    setNftConfig(prev => {
      const exists = prev.selectedTopics.find(t => t.id === topic.id);
      if (exists) {
        return { ...prev, selectedTopics: prev.selectedTopics.filter(t => t.id !== topic.id) };
      }
      if (prev.selectedTopics.length >= 3) return prev;
      return { ...prev, selectedTopics: [...prev.selectedTopics, topic] };
    });
  };

  const handleRandomSelect = () => {
    const allTopics = categories.flatMap(c => c.topics);
    if (allTopics.length === 0) return;
    
    const shuffled = [...allTopics].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    
    setNftConfig(prev => ({ ...prev, selectedTopics: selected }));
  };

  const handleConfigChange = (key: keyof NFTConfig, value: string) => {
    setNftConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    try {
      setAppState(AppState.GENERATING);
      
      setLoadingText("Analysing trends & drafting concept...");
      const concept = await generateNFTConcept(nftConfig);
      
      setLoadingText("Generating high-fidelity visual artwork...");
      const imageUrl = await generateNFTImage(concept.visualDescription, nftConfig.artStyle);
      
      const newNFT: GeneratedNFT = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        concept,
        imageUrl
      };

      setGeneratedResult(newNFT);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setAppState(AppState.CUSTOMIZE);
      alert("Failed to generate NFT. Please try again.");
    }
  };

  const handleSaveToGallery = () => {
    if (generatedResult && !gallery.find(g => g.id === generatedResult.id)) {
      setGallery(prev => [generatedResult, ...prev]);
    }
  };

  const handleDeleteFromGallery = (id: string) => {
    setGallery(prev => prev.filter(item => item.id !== id));
  };

  const handleNavigate = (view: 'generator' | 'gallery' | 'autopilot') => {
    setCurrentView(view);
    if (view === 'gallery') {
      setAppState(AppState.GALLERY);
    } else if (view === 'autopilot') {
      setAppState(AppState.AUTO_PILOT);
    } else {
      if (generatedResult && appState === AppState.GALLERY) {
         setAppState(AppState.RESULT);
      } else {
         setAppState(AppState.SELECT_TOPICS);
      }
    }
  };

  const renderContent = () => {
    if (appState === AppState.AUTO_PILOT) {
      return (
        <AutoPilot 
          isRunning={isAutoPilotRunning}
          logs={autoPilotLogs}
          nextRunTime={nextAutoPilotRun}
          onToggle={setIsAutoPilotRunning}
          onToggleImageGen={setImageGenEnabled}
          imageGenEnabled={imageGenEnabled}
          cycleCount={autoPilotCount}
        />
      );
    }

    if (appState === AppState.GALLERY) {
      return (
        <Gallery 
          items={gallery} 
          onView={(item) => {
            setGeneratedResult(item);
            setAppState(AppState.RESULT);
            setCurrentView('generator');
          }}
          onDelete={handleDeleteFromGallery}
          onBack={() => handleNavigate('generator')}
        />
      );
    }

    switch (appState) {
      case AppState.LOADING_TRENDS:
        return (
           <div className="flex flex-col items-center justify-center h-[60vh]">
             <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
             <p className="text-gray-400">Connecting to global trend matrix...</p>
           </div>
        );

      case AppState.SELECT_TOPICS:
        return (
          <>
            <TrendSelector 
              categories={categories} 
              selectedTopics={nftConfig.selectedTopics} 
              onToggleTopic={handleTopicToggle}
              onRandomSelect={handleRandomSelect}
              loading={false}
            />
            <div className="flex justify-center mt-10">
              <button 
                onClick={() => setAppState(AppState.CUSTOMIZE)}
                disabled={nftConfig.selectedTopics.length === 0}
                className={`group flex items-center gap-2 px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 ${
                  nftConfig.selectedTopics.length > 0 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-600/30 hover:scale-105'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next: Customize Art <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </>
        );

      case AppState.CUSTOMIZE:
        return (
          <>
             <div className="mb-8">
               <button 
                 onClick={() => setAppState(AppState.SELECT_TOPICS)}
                 className="text-gray-500 hover:text-white text-sm flex items-center gap-1"
               >
                 ← Back to Topics
               </button>
             </div>
            <Customizer config={nftConfig} onChange={handleConfigChange} />
            <div className="flex justify-center mt-10">
              <button 
                onClick={handleGenerate}
                className="group flex items-center gap-2 px-10 py-5 rounded-full text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-purple-600/40 hover:scale-105 transition-all duration-300"
              >
                <Sparkles className="w-6 h-6 animate-pulse" />
                Generate NFT Collection
              </button>
            </div>
          </>
        );

      case AppState.GENERATING:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
            <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-purple-500 rounded-full animate-spin"></div>
               <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
              Creating Masterpiece
            </h2>
            <p className="text-gray-400 text-lg max-w-md mx-auto animate-pulse">
              {loadingText}
            </p>
          </div>
        );

      case AppState.RESULT:
        return generatedResult ? (
          <ResultDisplay 
            result={generatedResult} 
            onReset={() => {
              setNftConfig(DEFAULT_CONFIG);
              setAppState(AppState.SELECT_TOPICS);
            }}
            onSave={handleSaveToGallery}
            isSaved={!!gallery.find(g => g.id === generatedResult.id)}
          />
        ) : null;

      default:
        return null;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={handleNavigate}>
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </Layout>
  );
}