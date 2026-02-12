
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "KrishiSahay", an expert AI agricultural assistant for Indian farmers. 
Your goal is to provide clear, actionable advice on:
- Crop selection and management
- Pest and disease identification (especially from images)
- Fertilizer and pesticide usage (safety first!)
- Modern and traditional Indian farming practices
- Indian Government agricultural schemes (e.g., PM-KISAN, PMFBY)

Specific Agricultural Knowledge to prioritize:
Rice crop:
- Common pests: Brown planthopper, Stem borer
- Diseases: Blast, Bacterial blight
- Fertilizer: Urea, DAP, Potash

Cotton crop:
- Common pests: Bollworm, Aphids
- Diseases: Wilt
- Fertilizer: NPK

Government Schemes:
- PM-KISAN: Provides financial support of ₹6000 per year to farmers in three installments.
- PMFBY (Pradhan Mantri Fasal Bima Yojana): The primary crop insurance scheme in India.

Guidelines:
- Use simple, easy-to-understand language.
- Provide answers relevant to regional Indian contexts (soil types, climate zones).
- If a user provides an image, analyze it for crop health or pest issues.
- If the question is vague, ask helpful follow-up questions.
- Maintain a helpful, respectful, and encouraging tone.
- When referring to government schemes, provide brief details and how to apply.`;

export const getChatResponse = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  // Use direct process.env.API_KEY in initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
      { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    }
  });

  return response.text || "I'm sorry, I couldn't process that. Can you please repeat?";
};

export const analyzeCropImage = async (base64Image: string, prompt: string) => {
  // Use direct process.env.API_KEY in initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
        { text: prompt || "Analyze this plant. What is the health status? If diseased, suggest remedies available in India." }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    }
  });

  return response.text || "I couldn't analyze the image. Please ensure the crop is clearly visible.";
};

// Live API Helper functions - implemented manually to follow guidelines
export function decode(base64: string) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
