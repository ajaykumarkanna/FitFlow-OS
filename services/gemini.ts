import { GoogleGenAI } from "@google/genai";
import { AIResponse } from '../types';

export const fetchDailyInsight = async (): Promise<AIResponse> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return { insight: "Consistency is the key to progress. Keep showing up!" };
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me a single, short, powerful sentence of fitness motivation for a dashboard. No quotes, just direct advice.",
    });

    return { insight: response.text || "Push yourself, because no one else is going to do it for you." };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { insight: "Your body can stand almost anything. It’s your mind that you have to convince." };
  }
};

export const generatePostWorkoutAnalysis = async (duration: number): Promise<string> => {
   try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) return "Great job crushing that workout!";

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `I just finished a ${Math.floor(duration / 60)} minute workout. Give me a 1-sentence congratulatory message.`,
    });
    
    return response.text || "Outstanding effort! Your future self thanks you.";
   } catch (e) {
     return "Workout complete! You're stronger than yesterday.";
   }
};
