import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFighterImage = async (base64Image: string): Promise<any> => {
  try {
    // Clean base64 string if it contains metadata header
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const model = "gemini-2.5-flash"; // Good balance of speed and vision capabilities
    
    const prompt = `
      Analyze this image in the context of the Bangladesh Liberation War (1971) or general Bangladesh history.
      
      Tasks:
      1. Identification: Identify if this is a famous Bir Sreshtho, Bir Uttom, political figure, or intellectual. If unknown, describe their likely role (Freedom Fighter, Guerrilla, Civilian).
      2. Detailed History: Provide a completely detailed history regarding the subject or the visual context. If the person is specific, tell their life story and contribution to 1971. If generic, describe the historical significance of such fighters/scenes during the war.
      3. Visual Analysis: Analyze attire, weapons, background, and mood.
      4. Interview Excerpt: Generate a fictional but historically accurate quote that captures the emotion of the image.
      5. Confidence: Estimate a confidence score (0-100) for the identification/analysis.

      Return the response in JSON format.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            identified: { type: Type.BOOLEAN },
            name: { type: Type.STRING, description: "Name of person or 'Unknown Freedom Fighter'" },
            rank: { type: Type.STRING, description: "Military rank or designation" },
            sector: { type: Type.STRING, description: "Likely sector (1-11) or location context" },
            description: { type: Type.STRING, description: "Completely detailed historical narrative and visual analysis" },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            interviewExcerpt: { type: Type.STRING, description: "A quote representing their spirit" },
            confidenceScore: { type: Type.NUMBER, description: "Confidence score between 0 and 100" }
          },
          required: ["identified", "name", "description", "interviewExcerpt", "tags", "confidenceScore"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};

export const generateHistoricalContext = async (query: string) => {
   const model = "gemini-2.5-flash";
   const response = await ai.models.generateContent({
      model,
      contents: `Provide a brief, inspiring historical context about this topic regarding Bangladesh 1971: ${query}. Keep it under 100 words.`
   });
   return response.text;
}