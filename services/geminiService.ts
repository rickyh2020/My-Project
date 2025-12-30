
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeFinancialData(transactions: any[]) {
  const prompt = `
    As a professional financial advisor, analyze the following transactions for a small business:
    ${JSON.stringify(transactions)}
    
    Provide:
    1. A summary of current financial health.
    2. Three actionable tips for optimization.
    3. Potential risks identified.
    
    Keep the tone professional and the response concise (max 200 words).
  `;

  try {
    // Using gemini-3-pro-preview for complex reasoning task as per guidelines.
    // We call generateContent directly on ai.models.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    });
    // The .text property is a getter that returns the generated string.
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to perform financial analysis at this time. Please check your transaction history manually.";
  }
}
