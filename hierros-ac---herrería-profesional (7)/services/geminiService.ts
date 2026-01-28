
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

/**
 * Inicialización segura del cliente Gemini.
 * Se utiliza una función para instanciar solo cuando sea necesario,
 * evitando errores fatales si process.env.API_KEY está temporalmente ausente.
 */
const getAI = () => {
  const apiKey = process.env.API_KEY || "";
  return new GoogleGenAI({ apiKey });
};

/**
 * Obtiene información de contexto geográfico para el taller usando Grounding de Google Maps.
 */
export const getWorkshopLocationInfo = async (query: string, lat: number, lng: number) => {
  try {
    const ai = getAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng
            }
          }
        }
      },
    });
    
    return { 
      text: response.text || "Ubicados estratégicamente en el sector industrial de Río Cuarto.", 
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] 
    };
  } catch (error) {
    console.error("Error al obtener datos de mapas:", error);
    return { text: "Estamos ubicados en Azopardo 735, Río Cuarto. ¡Te esperamos!", sources: [] };
  }
};

/**
 * Genera descripciones automáticas para el catálogo administrativo.
 */
export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  try {
    const ai = getAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escribe una descripción técnica y comercial de máximo 150 caracteres para un producto de la herrería "Hierros AC" llamado "${productName}" de la categoría "${category}". Enfócate en la durabilidad del hierro y calidad de terminación.`,
    });
    return response.text?.trim() || "Calidad artesanal garantizada por Hierros AC.";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Hierro y madera de la mejor calidad, fabricado con precisión industrial.";
  }
};

/**
 * Edita una imagen de producto enviando una imagen base64 y un prompt al modelo gemini-2.5-flash-image.
 */
export const editProductImage = async (base64Data: string, prompt: string, mimeType: string): Promise<string | null> => {
  try {
    const ai = getAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const encodedData = part.inlineData.data;
          const returnedMimeType = part.inlineData.mimeType || 'image/png';
          return `data:${returnedMimeType};base64,${encodedData}`;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error("Error al editar imagen con Gemini:", error);
    return null;
  }
};
