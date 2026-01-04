
import { GoogleGenAI, Type } from "@google/genai";
import { SymptomData, RiskAnalysis } from "../types";

// Always use a named parameter and obtain API key from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePCOSRisk = async (data: SymptomData): Promise<RiskAnalysis> => {
  const prompt = `Analyze the following patient data for Polycystic Ovary Syndrome (PCOS) risk. 
    Age: ${data.age}, Weight: ${data.weight}kg, Height: ${data.height}cm, 
    Cycle: ${data.regularity} (avg ${data.cycleLength} days),
    Recent Weight Gain: ${data.weightGain}, 
    Hirsutism (excess hair): ${data.hirsutism}, 
    Acne: ${data.acne}, 
    Hair Loss: ${data.hairLoss}, 
    Skin Darkening: ${data.skinDarkening}, 
    Fast Food: ${data.fastFood}, 
    Exercise: ${data.exercise}.
    
    Provide a clinical-style risk assessment. This is for educational purposes.`;

  // Use gemini-3-pro-preview for complex reasoning and clinical-style analysis
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskLevel: { type: Type.STRING, description: "Low, Medium, or High" },
          confidenceScore: { type: Type.NUMBER },
          analysisSummary: { type: Type.STRING },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          disclaimer: { type: Type.STRING },
          contributingFactors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                factor: { type: Type.STRING },
                impact: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["factor", "impact", "reason"]
            }
          }
        },
        required: ["riskLevel", "confidenceScore", "analysisSummary", "recommendations", "disclaimer", "contributingFactors"]
      }
    }
  });

  // Extract text using the .text property and trim as per guidelines
  const jsonStr = response.text?.trim() || "{}";
  return JSON.parse(jsonStr) as RiskAnalysis;
};

export const startHealthChat = (systemInstruction: string) => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: systemInstruction,
    }
  });
};
