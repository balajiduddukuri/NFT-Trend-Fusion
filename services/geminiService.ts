import { GoogleGenAI, Type } from "@google/genai";
import { Category, NFTConfig, NFTConcept } from "../types";
import { FALLBACK_TRENDS } from "../constants";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// --- Types for Gemini Response Parsing ---

interface TrendItem {
  name: string;
  context: string;
}

interface CategoryTrends {
  categoryName: string;
  trends: TrendItem[];
}

// --- Fetch Trends ---

export const fetchTrendingTopics = async (): Promise<Category[]> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Identify 3 current trending topics for EACH of the following categories:
      Technology & AI, Crypto & Finance, Pop Culture, Gaming & Metaverse, Sports, Environmental & Social, Art & Fashion, Science & Space.
      
      For each topic, provide a very brief context (3-5 words).
      
      Return a JSON object with a "categories" array.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            categories: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  categoryName: { type: Type.STRING },
                  trends: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        context: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    const json = JSON.parse(response.text || "{}");

    if (!json.categories) {
      return FALLBACK_TRENDS.map(c => ({
          name: c.name,
          topics: c.topics
      }));
    }

    return json.categories.map((cat: CategoryTrends, idx: number) => ({
      name: cat.categoryName,
      topics: cat.trends.map((t, tIdx) => ({
        id: `${idx}-${tIdx}`,
        name: t.name,
        category: cat.categoryName,
        context: t.context
      }))
    }));

  } catch (error) {
    console.error("Error fetching trends:", error);
    // Return fallback if API fails
    return FALLBACK_TRENDS.map(c => ({
      name: c.name,
      topics: c.topics
    }));
  }
};

// --- Generate NFT Concept (Text) ---

export const generateNFTConcept = async (config: NFTConfig): Promise<NFTConcept> => {
  const model = "gemini-2.5-flash";
  
  const topicList = config.selectedTopics.map(t => `${t.name} (${t.context})`).join(", ");
  
  const systemInstruction = `
    You are a world-class NFT Strategist and Art Director. 
    Your goal is to create a production-ready, high-value NFT concept based on these trending topics: ${topicList}.

    CRITICAL GUIDELINES (Version 2.0):
    1. **Value-First Philosophy**: Focus on specific utility and deliverable benefits. Answer: Why would someone buy this?
    2. **Community-Centric**: The narrative should foster authentic engagement, not just hype.
    3. **Realistic Roadmap**: Milestones must be achievable (e.g., exclusive access, digital downloads, community events). Avoid "guaranteed 100x" or financial promises.
    4. **Risk Mitigation**: Ensure the concept respects copyright, avoids controversy, and is culturally sensitive.
    5. **Platform Optimization**: Create content specifically tailored for each social platform (Threads for X, Scripts for TikTok).

    User Preferences:
    - Style: ${config.artStyle}
    - Color: ${config.colorPreference}
    - Mood: ${config.mood}
    - Extra Elements: ${config.additionalElements}

    Output must be a valid JSON object matching the schema.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: "Generate the NFT concept JSON with detailed roadmap, utility, and social kit.",
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          visualDescription: { type: Type.STRING, description: "A detailed prompt for a 4K image generator" },
          style: { type: Type.STRING },
          story: { type: Type.STRING },
          utility: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of specific benefits and utilities for holders"
          },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phase: { type: Type.STRING, description: "e.g. Phase 1, Q3 2025" },
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          rarityElements: { type: Type.ARRAY, items: { type: Type.STRING } },
          socialMedia: {
            type: Type.OBJECT,
            properties: {
              twitterThread: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "A 5-8 tweet thread. First tweet is the hook."
              },
              instagramCaption: { type: Type.STRING },
              linkedinPost: { type: Type.STRING },
              discordAnnouncement: { type: Type.STRING },
              tiktokScript: { 
                type: Type.STRING,
                description: "A short script for a TikTok/Reel including visual cues and audio suggestions"
              }
            }
          },
          hashtags: {
            type: Type.OBJECT,
            properties: {
              primary: { type: Type.ARRAY, items: { type: Type.STRING } },
              trending: { type: Type.ARRAY, items: { type: Type.STRING } },
              niche: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          marketingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          successMetrics: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Key performance indicators to track for this collection"
          }
        }
      }
    }
  });

  let text = response.text;
  if (!text) throw new Error("No content generated");
  
  // Clean possible markdown formatting
  text = text.replace(/^```json\s*/, "").replace(/^```/, "").replace(/```$/, "");

  return JSON.parse(text) as NFTConcept;
};

// --- Generate NFT Image ---

export const generateNFTImage = async (visualDescription: string, style: string): Promise<string> => {
  // Using Imagen 3.0 for more reliable image generation than Flash Image
  const model = "imagen-3.0-generate-001";
  
  const prompt = `
    Create a high-quality NFT artwork. 
    Style: ${style}.
    
    Description: ${visualDescription}.
    
    Quality requirements:
    - 4K resolution, highly detailed, production ready
    - Professional studio lighting and composition
    - Trending on ArtStation, Unreal Engine 5 render style, or intricate digital illustration (depending on style)
    - Vibrant colors, sharp details
    - No text or watermarks
  `;

  try {
    const response = await ai.models.generateImages({
      model,
      prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: "1:1",
        outputMimeType: "image/jpeg"
      }
    });

    if (response.generatedImages?.[0]?.image?.imageBytes) {
      return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    }
  } catch (error) {
    console.error("Imagen generation failed, falling back to Gemini Flash:", error);
    
    // Fallback to gemini-2.5-flash-image if Imagen fails or is not available
    const fallbackModel = "gemini-2.5-flash-image";
    const fallbackResponse = await ai.models.generateContent({
      model: fallbackModel,
      contents: {
        parts: [{ text: prompt }]
      }
    });

    for (const part of fallbackResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  }

  throw new Error("No image generated");
};
