import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResponse, TradeInput, MatrixType } from "../types";
import { CIO_SYSTEM_INSTRUCTION } from "../constants";

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    categorization: {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING, description: "Type of trade (e.g., Trend Following, Event Driven)" },
        matrixCode: { 
          type: Type.STRING, 
          enum: [MatrixType.A, MatrixType.B, MatrixType.C, MatrixType.D],
          description: "The categorization matrix code (A, B, C, or D)"
        },
        matrixDescription: { type: Type.STRING, description: "Short description of the matrix result (e.g., Good Trade, Bad Result)" },
      },
      required: ["type", "matrixCode", "matrixDescription"],
    },
    diagnosis: {
      type: Type.OBJECT,
      properties: {
        attribution: { type: Type.STRING, description: "Attribution of P/L (Alpha, Beta, Luck)" },
        counterfactual: { type: Type.STRING, description: "What should have been done differently?" },
      },
      required: ["attribution", "counterfactual"],
    },
    scoring: {
      type: Type.OBJECT,
      properties: {
        logic: { type: Type.NUMBER, description: "Score 0-10 for Logic" },
        execution: { type: Type.NUMBER, description: "Score 0-10 for Execution" },
        risk: { type: Type.NUMBER, description: "Score 0-10 for Risk Management" },
        total: { type: Type.NUMBER, description: "Weighted total score" },
        summary: { type: Type.STRING, description: "Short summary of why this score was given" },
      },
      required: ["logic", "execution", "risk", "total", "summary"],
    },
    psychology: { type: Type.STRING, description: "Psychological analysis of the trade" },
    actionPlan: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of actionable advice",
    },
  },
  required: ["categorization", "diagnosis", "scoring", "psychology", "actionPlan"],
};

export const analyzeTrade = async (input: TradeInput): Promise<AnalysisResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Analyze this trade:
    1. Ticker: ${input.ticker}
    2. Action: ${input.action} @ ${input.price} (Qty: ${input.quantity})
    3. Rationale: ${input.rationale}
    4. Result/Status: ${input.result}
    5. Self-Reflection: ${input.reflection}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: CIO_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.7, 
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as AnalysisResponse;
    return data;
  } catch (error) {
    console.error("Error analyzing trade:", error);
    throw error;
  }
};