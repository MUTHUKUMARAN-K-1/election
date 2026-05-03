import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getElectionAdvice(messages: Array<{role: 'user' | 'assistant', content: string}>) {
  try {
    // Format the history for the model
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview", // Leveraging the smartest model
      contents,
      config: {
        systemInstruction: `You are CivicGuide, a highly intelligent, non-partisan, and accurate election assistant. 
        Leverage your Google Search grounding to provide accurate, real-time election laws, requirements, and deadlines.
        Always maintain an objective and encouraging tone. If asked for a political opinion, professionally decline and pivot back to the voting process. Use markdown for format.`,
        tools: [{ googleSearch: {} }], // Google Services: Search Grounding to eliminate hallucinations
        temperature: 0.2, // Lower temperature for more factual responses
      },
    });

    return {
      text: response.text || "I am processing that information...",
      // Optional: extract sources if available in response.candidates
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "I'm sorry, I'm having trouble connecting right now. Please try again later." };
  }
}

export async function getLiveElectionResults(query: string = "Latest major US general or state election results") {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Search for the latest live or most recently concluded election results for: ${query}. 
      Return ONLY a raw JSON array (no markdown blocks or backticks) of up to 3 objects representing key races or ballot measures. 
      Keys must be exactly: "title" (string, e.g., "Presidential Race" or "Prop 302"), "leader" (string, the current leader or outcome), "margin" (string, e.g., "51.2% - 48.8%"), "status" (string, e.g., "95% reporting" or "Projected Winner").`,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1, // Highly deterministic
      },
    });

    let text = response.text || "[]";
    // Clean up potential markdown formatting if the model disobeys instructions
    text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Live Results Gemini Error:", error);
    return [];
  }
}
