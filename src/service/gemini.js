import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const FALLBACK_MESSAGE =
  "Sorry, I couldn't process that right now. Please try again in a moment.";
const MISSING_KEY_MESSAGE =
  "AI assistant is not configured yet. Please add your Gemini API key.";
const QUOTA_MESSAGE =
  "XFarm AI has hit its usage limit for now. Please try again shortly.";
const NETWORK_MESSAGE =
  "Couldn't reach XFarm AI — check your internet connection and try again.";

const SYSTEM_INSTRUCTION =
  "You are XFarm AI, a helpful farming assistant inside the AgriGrow app. " +
  "You answer questions about crops, plant diseases, fertilizers, soil health, " +
  "weather, irrigation, pest control, and market prices. Keep answers practical, " +
  "concise, and easy to understand for farmers.";

let ai = null;

function getClient() {
  if (!API_KEY) {
    console.error(
      "VITE_GEMINI_API_KEY is missing. Add it to your .env file at the project root and restart the dev server."
    );
    return null;
  }

  if (!ai) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  return ai;
}

function classifyError(error) {
  const status = error?.status ?? error?.response?.status;
  const message = (error?.message || "").toLowerCase();

  const isQuota =
    status === 429 ||
    message.includes("quota") ||
    message.includes("rate limit") ||
    message.includes("resource_exhausted");

  const isNetwork =
    !status &&
    (message.includes("network") ||
      message.includes("failed to fetch") ||
      message.includes("fetch failed") ||
      error?.name === "TypeError");

  if (isQuota) return QUOTA_MESSAGE;
  if (isNetwork) return NETWORK_MESSAGE;
  return FALLBACK_MESSAGE;
}

export async function askGemini(prompt) {
  try {
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return "Please ask a question so I can help.";
    }

    const client = getClient();
    if (!client) {
      return MISSING_KEY_MESSAGE;
    }

    const response = await client.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const text = response?.text;

    if (!text || typeof text !== "string" || !text.trim()) {
      console.error("Gemini API returned an empty response for prompt:", prompt);
      return FALLBACK_MESSAGE;
    }

    return text.trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    return classifyError(error);
  }
}