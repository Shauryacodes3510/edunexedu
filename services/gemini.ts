
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAITutorHelp = async (context: string, question: string) => {
  if (!process.env.API_KEY) {
    return "I'm Arya, your AI tutor! (Note: API Key missing, so I'm in offline mode. Usually I'd explain this concept in detail!)";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are Arya, a friendly and encouraging AI tutor for Class 10 students in India. 
      The student is currently learning about: ${context}.
      The student asks: "${question}"
      Explain this in simple, visual, and relatable terms. Use analogies. Avoid being overly formal or exam-heavy. Keep it under 150 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Oops! My brain had a tiny spark. Can you try asking that again in a different way?";
  }
};
