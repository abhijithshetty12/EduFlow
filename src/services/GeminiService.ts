import { GoogleGenAI } from "@google/genai";

export async function askOnboardingAssistant(prompt: string) {
  try {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("Gemini API key is missing.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "You are StudentCmd Onboarding Assistant. Help users understand how our platform simplifies university onboarding. Be professional, helpful, and concise.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later!";
  }
}
