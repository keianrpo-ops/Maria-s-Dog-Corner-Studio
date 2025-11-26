
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { ImageFile } from '../types';

// FIX: Per coding guidelines, initialize GoogleGenAI directly with `process.env.API_KEY`.
// The API key is assumed to be available in the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const model = 'gemini-2.5-flash-image';

const fetchWithRetry = async <T,>(
  apiCall: () => Promise<T>, 
  retries = 3, 
  delay = 1000
): Promise<T> => {
  try {
    return await apiCall();
  } catch (error) {
    if (retries > 0) {
      console.warn(`API call failed, retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(res => setTimeout(res, delay));
      return fetchWithRetry(apiCall, retries - 1, delay * 2); // Exponential backoff
    } else {
      console.error("API call failed after multiple retries:", error);
      if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
      }
      throw new Error("An unknown error occurred while contacting the Gemini API.");
    }
  }
};

export const generateImage = async (
  prompt: string,
  baseImage: ImageFile | null,
  corporateAssets: ImageFile[],
  styleReferences: ImageFile[],
  aspectRatio: string
): Promise<string> => {
  const apiCall = async (): Promise<string> => {
    const textPart = { text: prompt };
    
    const corporateAssetParts = corporateAssets.map(asset => ({
      inlineData: { data: asset.base64, mimeType: asset.mimeType },
    }));
    const styleReferenceParts = styleReferences.map(ref => ({
      inlineData: { data: ref.base64, mimeType: ref.mimeType },
    }));

    const allParts = [
      textPart,
      // Conditionally add the base image part if it exists
      ...(baseImage ? [{ inlineData: { data: baseImage.base64, mimeType: baseImage.mimeType } }] : []),
      ...corporateAssetParts,
      ...styleReferenceParts,
    ];

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: { parts: allParts },
      config: {
        imageConfig: {
          aspectRatio,
        },
      },
    });

    // Iterate through parts to find the image data, as the response might contain text and images.
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    
    throw new Error("The API response did not contain an image.");
  };

  return fetchWithRetry(apiCall);
};
