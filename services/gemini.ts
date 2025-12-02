import { GoogleGenAI } from "@google/genai";
import { SearchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchProductsAndPlaces = async (
  query: string,
  location?: { latitude: number; longitude: number }
): Promise<SearchResult> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the tools configuration
    const tools: any[] = [{ googleMaps: {} }];
    
    // Construct toolConfig if location is available
    const toolConfig: any = location ? {
      retrievalConfig: {
        latLng: {
          latitude: location.latitude,
          longitude: location.longitude
        }
      }
    } : undefined;

    const response = await ai.models.generateContent({
      model,
      contents: `Find and review places or products related to: "${query}". 
      Provide a helpful summary of the options, comparing ratings and reviews if available. 
      Focus on local availability and quality based on the location provided.
      
      IMPORTANT LANGUAGE INSTRUCTION:
      Detect the language of the user's query ("${query}"). 
      If the query is written in Amharic, your entire response (summary and analysis) MUST be in Amharic.
      If the query is in English, respond in English.`,
      config: {
        tools,
        toolConfig,
      },
    });

    const candidate = response.candidates?.[0];
    const text = candidate?.content?.parts?.map(p => p.text).join('') || "No text description available.";
    
    // Extract grounding chunks safely
    const groundingChunks = candidate?.groundingMetadata?.groundingChunks || [];

    return {
      text,
      groundingChunks
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};