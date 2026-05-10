import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL_NAME = "gemini-2.5-flash";

export const generateContent = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    
    // Handle different response formats
    let textContent = null;
    
    if (typeof response === 'string') {
      textContent = response;
    } else if (response.text) {
      textContent = response.text;
    } else if (response.candidates && response.candidates[0]) {
      const candidate = response.candidates[0];
      if (candidate.content && candidate.content.parts && candidate.content.parts[0]) {
        textContent = candidate.content.parts[0].text;
      }
    }
    
    if (!textContent) {
      console.error("Unexpected Gemini response structure:", JSON.stringify(response).substring(0, 200));
      throw new Error("No text content in Gemini response");
    }
    
    return textContent;
  } catch (error) {
    console.error("Gemini API error:", error.message);
    throw new Error("Failed to generate content from Gemini: " + error.message);
  }
};