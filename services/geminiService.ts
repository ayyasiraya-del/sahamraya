
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeStockChart = async (imageBase64: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
        { text: "Analisis grafik saham ini secara mendalam. Identifikasi level support dan resistance kunci, pola grafik (seperti Cup and Handle, Double Bottom, dsb), dan berikan rekomendasi apakah saham ini cocok untuk strategi Scalping, BSJP, atau Swing Trading berdasarkan indikator teknikal yang terlihat. Berikan seluruh penjelasan dalam Bahasa Indonesia yang profesional dan mudah dipahami." }
      ]
    }
  });
  return response.text;
};

export const getMarketNews = async (ticker: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Berikan sentimen pasar terbaru dan berita terkini untuk kode saham: ${ticker} di Indonesia. Apakah ada katalis positif atau negatif? Berikan ringkasan dalam Bahasa Indonesia.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const generateMascot = async (prompt: string, size: "1K" | "2K" | "4K" = "1K") => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    }
  });
  
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
