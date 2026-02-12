
import { GoogleGenAI, Type } from "@google/genai";
import { VerificationResult, RiskLevel, Applicant } from "./types";
import { SCORING_WEIGHTS } from "./constants";

// Following guidelines: System instruction and other configs for model generation.
const SYSTEM_PROMPT = `Analyze the provided content (text or image) for potential recruitment scams. 
Use the following rules and weights:
- Fee request: ${SCORING_WEIGHTS.FEE_REQUESTED} pts
- Unverified/Informal source (e.g. personal Gmail/WhatsApp for official business): ${SCORING_WEIGHTS.UNVERIFIED_SOURCE} pts
- Generic/Vague message: ${SCORING_WEIGHTS.GENERIC_MESSAGE} pts
- High Urgency: ${SCORING_WEIGHTS.URGENCY_LANGUAGE} pts
- Poor Grammar/Formatting: ${SCORING_WEIGHTS.POOR_GRAMMAR} pts`;

const GENERATION_CONFIG = {
  systemInstruction: SYSTEM_PROMPT,
  responseMimeType: "application/json",
  responseSchema: {
    type: Type.OBJECT,
    properties: {
      factors: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            rule: { type: Type.STRING },
            points: { type: Type.NUMBER },
            description: { type: Type.STRING }
          },
          required: ["rule", "points", "description"]
        }
      },
      summary: { type: Type.STRING },
      extractedText: { type: Type.STRING, description: "The full text extracted from the image via OCR." }
    },
    required: ["factors", "summary", "extractedText"]
  }
};

// Analysis of job offer text for potential scams.
export const analyzeJobOffer = async (text: string): Promise<VerificationResult> => {
  // Always initialize client right before call for fresh key access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Job Offer Text: "${text}"`,
    config: GENERATION_CONFIG,
  });
  return parseGeminiResponse(response.text);
};

// OCR and scam analysis for job offer images.
export const analyzeJobImage = async (base64Data: string, mimeType: string): Promise<VerificationResult & { extractedText: string }> => {
  // Always initialize client right before call for fresh key access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType } },
        { text: "Perform OCR on this image and analyze for scams." }
      ]
    },
    config: GENERATION_CONFIG,
  });
  const parsed = parseGeminiResponse(response.text);
  const raw = JSON.parse(response.text || '{}');
  return { ...parsed, extractedText: raw.extractedText || "" };
};

// Background vetting of applicant credentials against job requirements.
export const vetApplicant = async (name: string, qualification: string, jobTitle: string): Promise<{rating: number, securityStatus: 'CLEAR' | 'FLAGGED'}> => {
  // Always initialize client right before call for fresh key access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this applicant for the role of ${jobTitle}. 
    Name: ${name}
    Qualifications: ${qualification}
    
    Assign a fit rating (0-100) and a securityStatus ('CLEAR' if professional, 'FLAGGED' if inconsistent or suspicious).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rating: { type: Type.NUMBER },
          securityStatus: { type: Type.STRING, enum: ['CLEAR', 'FLAGGED'] }
        },
        required: ["rating", "securityStatus"]
      }
    }
  });
  
  try {
    return JSON.parse(response.text || '{"rating": 50, "securityStatus": "CLEAR"}');
  } catch (e) {
    return { rating: 50, securityStatus: 'CLEAR' };
  }
};

// Simulated image generation for demonstration of verification capabilities.
export const generateJobOfferImage = async (type: 'safe' | 'scam'): Promise<string> => {
  const prompt = type === 'safe' 
    ? "A high-quality smartphone screenshot of a formal, professional job offer email from 'Vizhinjam International Seaport'. The text is clean, mentions a 'Senior Berth Master' role, lists a salary of 80,000 INR, and has a professional corporate signature. No mention of money or fees. White background, blue and grey accents."
    : "A smartphone screenshot of a suspicious WhatsApp chat message. The sender has a generic profile picture. The message says: 'CONGRATULATIONS! You are selected for Port Logistics. To confirm your entry pass, please pay 5000 INR registration fee to the HR manager immediately. Salary 1 Lakh per month.' Use urgent emojis and slightly poor formatting.";

  // Always initialize client right before call for fresh key access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: { aspectRatio: "9:16" }
    }
  });

  // Iterating through parts to find the image part as per guidelines.
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

// Helper to parse Gemini JSON responses into local result types.
const parseGeminiResponse = (jsonText: string | undefined): VerificationResult => {
  try {
    const rawResult = JSON.parse(jsonText || '{}');
    let score = 0;
    rawResult.factors?.forEach((f: any) => score += f.points);

    let level = RiskLevel.SAFE;
    if (score >= 61) level = RiskLevel.SCAM;
    else if (score >= 31) level = RiskLevel.SUSPICIOUS;

    return {
      score,
      level,
      factors: rawResult.factors || [],
      summary: rawResult.summary || "Analysis complete."
    };
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return {
      score: 0,
      level: RiskLevel.SAFE,
      factors: [],
      summary: "Could not analyze the content effectively."
    };
  }
};
