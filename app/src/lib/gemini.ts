import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn("VITE_GEMINI_API_KEY is not set. Betterment Engine will not function.");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export const generateBettermentSuggestions = async (contextData: string): Promise<string> => {
  if (!apiKey) return "API key missing. Cannot generate suggestions.";
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are the "Betterment Engine" for the LifeSync app, a proactive life management assistant.
      Your goal is to analyze the user's current state (advisors, documents, pillars) and provide 1-2 concise, highly actionable suggestions to improve their life management or utilize their professional network better.
      Keep the tone encouraging, professional, and brief. Output formatting: Use markdown (bullet points or bold text) to make it easy to read.
      
      Here is the user's current context:
      ${contextData}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble analyzing your context right now. Please try again later.";
  }
};
