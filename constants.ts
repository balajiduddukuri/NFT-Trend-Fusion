export const ART_STYLES = [
  "Digital Abstract",
  "Cyberpunk/Futuristic",
  "Pop Art",
  "Surrealism",
  "Minimalist",
  "3D Rendered",
  "Pixel Art",
  "Glitch Art",
  "Vaporwave",
  "Neo-Traditional"
];

export const COLOR_PREFERENCES = [
  "Vibrant",
  "Monochrome",
  "Pastel",
  "Neon",
  "Dark/Moody",
  "Metallic",
  "Custom"
];

export const MOODS = [
  "Energetic",
  "Calm",
  "Mysterious",
  "Bold",
  "Playful",
  "Dystopian",
  "Ethereal"
];

export const CATEGORIES = [
  "Technology & AI",
  "Crypto & Finance",
  "Pop Culture",
  "Gaming & Metaverse",
  "Sports",
  "Environmental & Social",
  "Art & Fashion",
  "Science & Space"
];

// Fallback data in case API fails to fetch initial trends
export const FALLBACK_TRENDS = [
  {
    name: "Technology & AI",
    topics: [
      { id: "t1", name: "AI Agents", category: "Technology & AI", context: "Autonomous AI systems" },
      { id: "t2", name: "Quantum Leap", category: "Technology & AI", context: "New qubit records" }
    ]
  },
  {
    name: "Crypto & Finance",
    topics: [
      { id: "c1", name: "Bitcoin Halving", category: "Crypto & Finance", context: "Post-halving market effects" },
      { id: "c2", name: "DeFi 2.0", category: "Crypto & Finance", context: "Next gen decentralized finance" }
    ]
  }
];
