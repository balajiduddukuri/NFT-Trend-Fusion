export interface TrendingTopic {
  id: string;
  name: string;
  category: string;
  context: string;
}

export interface Category {
  name: string;
  topics: TrendingTopic[];
}

export interface NFTConfig {
  selectedTopics: TrendingTopic[];
  artStyle: string;
  colorPreference: string;
  mood: string;
  additionalElements: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  description: string;
}

export interface SocialMediaContent {
  twitterThread: string[];
  instagramCaption: string;
  linkedinPost: string;
  discordAnnouncement: string;
  tiktokScript: string;
}

export interface HashtagStrategy {
  primary: string[];
  trending: string[];
  niche: string[];
}

export interface NFTConcept {
  title: string;
  visualDescription: string;
  style: string;
  story: string;
  utility: string[];
  roadmap: RoadmapPhase[];
  rarityElements: string[];
  socialMedia: SocialMediaContent;
  hashtags: HashtagStrategy;
  marketingTips: string[];
  successMetrics: string[];
}

export interface GeneratedNFT {
  id: string;
  timestamp: number;
  concept: NFTConcept;
  imageUrl: string | null;
}

export interface AutoPilotLog {
  id: string;
  timestamp: number;
  action: string;
  status: 'success' | 'pending' | 'error';
  details: string;
}

export enum AppState {
  LOADING_TRENDS,
  SELECT_TOPICS,
  CUSTOMIZE,
  GENERATING,
  RESULT,
  GALLERY,
  AUTO_PILOT,
  ERROR
}