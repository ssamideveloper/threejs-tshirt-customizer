import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTexture = async (prompt: string, model: string = 'gemini-2.5-flash-image'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: `Generate a high-quality, creative, and artistic digital design, logo, or pattern based on this prompt: "${prompt}". 
                   The image should be suitable for printing on a T-shirt. 
                   If it's a logo, ensure it has a clean background or looks good as a decal. 
                   Make it visually striking and modern.`
          }
        ]
      }
    });

    // Find the image part in the response
    for (const candidate of response.candidates || []) {
      for (const part of candidate.content.parts) {
         if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
         }
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};