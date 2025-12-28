import { AnalysisResult } from "../types";

export const analyzeNewsContent = async (text: string): Promise<AnalysisResult> => {
  const apiKey = import.meta.env.VITE_GROK_API_KEY; // Aapki .env wali key

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile", // Groq ka sabse tez model
      messages: [
        {
          role: "system",
          content: "You are a professional fact-checker. Return ONLY a JSON object."
        },
        {
          role: "user",
          content: `Analyze this news and return strictly in JSON format:
            {
              "score": number,
              "verdict": "Reliable" | "Questionable" | "Unreliable" | "Potentially Misleading",
              "bias": "string",
              "sentiment": "string",
              "keyClaims": [{ "claim": "string", "isVerified": boolean, "explanation": "string" }],
              "logicalFallacies": [],
              "summary": "string",
              "sources": []
            }
            Text: ${text}`
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || "Groq API Error");
  }

  try {
    return JSON.parse(data.choices[0].message.content) as AnalysisResult;
  } catch (err) {
    throw new Error("Failed to parse analysis data.");
  }
};