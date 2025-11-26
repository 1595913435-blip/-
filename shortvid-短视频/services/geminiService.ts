import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedContent } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize the client safely
let ai: GoogleGenAI | null = null;

if (apiKey) {
  try {
    ai = new GoogleGenAI({ apiKey });
  } catch (e) {
    console.error("Failed to initialize GoogleGenAI client", e);
  }
}

export const generateVideoMetadata = async (prompt: string): Promise<GeneratedContent | null> => {
  if (!ai) {
    console.warn("Gemini API key is missing. Returning mock data.");
    return {
      title: "AI 自动生成标题 (模拟)",
      description: "这是模拟生成的描述，因为缺少 API Key。请配置有效的 API Key 以使用 AI 功能。",
      tags: ["模拟", "AI", "演示"]
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a catchy viral video title, a short engaging description, and 3 hashtags for a video about: ${prompt}. The content MUST be in Chinese (Simplified).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as GeneratedContent;

  } catch (error) {
    console.error("Error generating video metadata:", error);
    return null;
  }
};

export const smartSearch = async (query: string, videoTitles: string[]): Promise<string[]> => {
    if (!ai) return [];

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `I have the following list of video titles: ${JSON.stringify(videoTitles)}. 
            The user is searching for: "${query}". 
            Return a JSON array containing ONLY the strings of the video titles that are semantically relevant to the user's search. 
            If none are relevant, return an empty array.
            Consider Chinese semantic meaning.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });

        const text = response.text;
        if (!text) return [];
        return JSON.parse(text) as string[];
    } catch (error) {
        console.error("Error in smart search:", error);
        return [];
    }
}