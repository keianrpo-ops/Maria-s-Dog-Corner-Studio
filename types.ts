
export interface ImageFile {
  base64: string;
  mimeType: string;
}

export interface GenerationMetadata {
  id: string;
  prompt: string;
  aspectRatio: string;
  subjects: string[];
  timestamp: string;
}
