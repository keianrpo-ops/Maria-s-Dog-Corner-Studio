
import React, { useState, useCallback, useMemo } from 'react';
import { generateImage } from './services/geminiService';
import type { ImageFile } from './types';

// --- BRAND ASSETS ---
const LOGO_DATA_URL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAeAAAAEeCAYAAADgFsA/AAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAP+6SURBVHjarP13fF1Xde/9M+e09dZbf7d/t/9+v21/t9ta69Sptv1t2/627f/nP/9v/+/w8/WtNW/dt9Z+t9b9bv+5ftn2d999X2vNVa//x6v2//3/f//f/3/+l9f2vvf2bv/t/27/v1v/nNf1vvZaq/+9X/fX+n+d81X9X/V/1f+q/Kryq8r/+/+q/1f8q/7/f/t//X+d8Vf1f/V/9r/q/6n+V/Vf2v+r/q/6v+V/mv8l/V//r/V/2v8r/K/6r+V/W/qv5X9b/Kf1X/6/5X9b/K/yr/q/pftf/v/2v9v6p+1f1/f9/v/wEAAAAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg-this-is-a-very-long-base64-string...8/vAAAAAElFTkSuQmCC';

// --- CONSTANTS ---
const PRODUCT_CATEGORIES = [
  { name: 'Lamb', icon: '🐑' },
  { name: 'Chicken', icon: '🐔' },
  { name: 'Beef', icon: '🐄' },
  { name: 'Salmon', icon: '🐟' },
  { name: 'Vegetables', icon: '🥦' },
  { name: 'Liver', icon: '🟫' }
];
const ASPECT_RATIOS: { [key: string]: string } = {
  'Square (1:1)': '1:1',
  'Landscape (16:9)': '16:9',
  'Portrait (9:16)': '9:16',
};
const MAX_CORPORATE_ASSETS = 4;
const MAX_STYLE_REFERENCES = 10;
const PROMPT_PREFIX = "**GOLDEN RULE: ABSOLUTELY DO NOT ALTER THE CORPORATE ASSETS OR PRODUCT PACKAGING.** This is the most critical instruction. The provided brand assets, logos, and especially the product packaging images must remain **IDENTICAL** to the source. **NEVER** change their colors, shapes, text, logos, or any visual element. Your task is to integrate them perfectly into a new, hyper-realistic, natural-looking photograph, avoiding any AI-generated aesthetic. The final image must look like a real photo.";

// --- HELPER FUNCTIONS ---
const fileToBase64 = (file: File): Promise<ImageFile> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [header, base64] = result.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || file.type;
      resolve({ base64, mimeType });
    };
    reader.onerror = (error) => reject(error);
  });
};

const dataUrlToImageFile = (dataUrl: string): ImageFile => {
    const [header, base64] = dataUrl.split(',');
    const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
    return { base64, mimeType };
};


// --- ICONS (SVG Components) ---
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mr-2"><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9Z"/></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
const RefreshCcwIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 mr-2"><path d="M3 2v6h6"/><path d="M21 12A9 9 0 0 0 6 5.3L3 8"/><path d="M21 22v-6h-6"/><path d="M3 12a9 9 0 0 0 15 6.7l3-2.7"/></svg>;

// --- UI HELPER COMPONENTS ---

interface CardProps {
  title: string;
  children: React.ReactNode;
  borderColorClass?: string;
  subtitle?: string;
}

const Card: React.FC<CardProps> = ({ title, children, borderColorClass = 'border-gray-200 dark:border-gray-700', subtitle }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden`}>
    <div className={`p-6 border-l-4 ${borderColorClass}`}>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{subtitle}</p>}
        {children}
    </div>
  </div>
);

interface ImageSlotProps {
  imageFile: ImageFile;
  onRemove: () => void;
}

const ImageSlot: React.FC<ImageSlotProps> = ({ imageFile, onRemove }) => (
  <div className="relative group w-24 h-24 flex-shrink-0">
    <img
      src={`data:${imageFile.mimeType};base64,${imageFile.base64}`}
      alt="upload preview"
      className="w-full h-full object-cover rounded-md border border-gray-300 dark:border-gray-600"
    />
    <button
      onClick={onRemove}
      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
      aria-label="Remove image"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  </div>
);


interface ImageUploadAreaProps {
  onFilesChange: (files: ImageFile[]) => void;
  existingFiles: ImageFile[];
  maxFiles: number;
  title: string;
  id: string;
}

const ImageUploadArea: React.FC<ImageUploadAreaProps> = ({ onFilesChange, existingFiles, maxFiles, title, id }) => {
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length + existingFiles.length > maxFiles) {
      alert(`You can only upload a maximum of ${maxFiles} files.`);
      return;
    }
    const imageFiles = await Promise.all(files.map(fileToBase64));
    onFilesChange([...existingFiles, ...imageFiles]);
  };

  const handleRemove = (index: number) => {
    onFilesChange(existingFiles.filter((_, i) => i !== index));
  };
  
  const slotsAvailable = maxFiles - existingFiles.length;

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-4">
        {existingFiles.map((file, index) => (
          <ImageSlot key={index} imageFile={file} onRemove={() => handleRemove(index)} />
        ))}
      </div>
      {slotsAvailable > 0 && (
         <label htmlFor={id} className="cursor-pointer block w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 mx-auto mb-2 text-gray-400"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/></svg>
            <p className="text-sm text-gray-500 dark:text-gray-400">Drag & drop or click to upload</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Slots available: {slotsAvailable}</p>
            <input id={id} type="file" multiple accept="image/png, image/jpeg" className="hidden" onChange={handleFileChange} />
        </label>
      )}
    </div>
  );
};


interface ProductCategorySelectorProps {
    selectedCategories: string[];
    onCategoryChange: (category: string) => void;
}

const ProductCategorySelector: React.FC<ProductCategorySelectorProps> = ({ selectedCategories, onCategoryChange }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {PRODUCT_CATEGORIES.map(({ name, icon }) => {
            const isSelected = selectedCategories.includes(name);
            return (
                <button
                    key={name}
                    onClick={() => onCategoryChange(name)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center space-y-2 text-center font-medium
                        ${isSelected ? 'bg-teal-400 border-teal-500 text-white shadow-lg scale-105' : 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-teal-400 dark:hover:border-teal-500'}`}
                >
                    <span className="text-3xl">{icon}</span>
                    <span className="text-sm">{name}</span>
                </button>
            );
        })}
    </div>
);

interface ActionButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
  children: React.ReactNode;
  className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, disabled, isLoading, children, className }) => (
  <button
    onClick={onClick}
    disabled={disabled || isLoading}
    className={`w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 ${className} ${
      (disabled && !isLoading) ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed' : 'bg-teal-500 hover:bg-teal-600'
    }`}
  >
    {isLoading ? (
      <>
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Generating...
      </>
    ) : (
      children
    )}
  </button>
);


// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [baseImage, setBaseImage] = useState<ImageFile | null>(null);
    const [corporateAssets, setCorporateAssets] = useState<ImageFile[]>([]);
    const [styleReferences, setStyleReferences] = useState<ImageFile[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isGenerationDisabled = useMemo(() => !prompt.trim(), [prompt]);

    const handleGenerateClick = useCallback(async () => {
        if (isGenerationDisabled) return;
        setIsLoading(true);
        setError(null);
        setGeneratedImageUrl(null);

        let fullPrompt = PROMPT_PREFIX;
        if (selectedCategories.length > 0) {
            fullPrompt += `\n\n**CAMPAIGN FOCUS:** This image is for a marketing campaign focusing on the following product flavors: **${selectedCategories.join(', ')}**. Ensure the scene reflects the essence of these ingredients and prominently features the correct product packaging for each selected flavor.`;
        }
        fullPrompt += `\n\n**USER CREATIVE DIRECTION:** ${prompt}`;

        try {
            const generatedBase64 = await generateImage(fullPrompt, baseImage, corporateAssets, styleReferences, aspectRatio);
            setGeneratedImageUrl(`data:image/png;base64,${generatedBase64}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [prompt, baseImage, corporateAssets, styleReferences, aspectRatio, selectedCategories, isGenerationDisabled]);

    const handleRefineClick = useCallback(() => {
        if (!generatedImageUrl) return;
        const imageFile = dataUrlToImageFile(generatedImageUrl);
        setBaseImage(imageFile);
        setGeneratedImageUrl(null);
        setPrompt('');
    }, [generatedImageUrl]);
    
    const handleCategoryChange = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleDownload = () => {
        if (!generatedImageUrl) return;
        const link = document.createElement('a');
        link.href = generatedImageUrl;
        link.download = `mdc-studio-generation-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
            <main className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <header className="text-center mb-10">
                        <div className="flex items-center justify-center gap-4 mb-4">
                            <img src={LOGO_DATA_URL} alt="Maria's Dog Corner Logo" className="h-20 w-auto" />
                            <div className="text-left">
                                <h1 className="text-4xl sm:text-5xl font-extrabold" style={{color: '#00A99D'}}>Maria's Dog Corner</h1>
                                <h2 className="text-2xl sm:text-3xl font-bold" style={{color: '#F15A24'}}>Marketing Studio</h2>
                            </div>
                        </div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Generate or edit images with AI, always maintaining your brand identity.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Left Column: Inputs */}
                        <div className="space-y-8">
                            <Card title="1. Corporate Assets (Persistent)" subtitle="Logos, colors, and reference typography. (Max: 4)" borderColorClass="border-pink-400">
                                <ImageUploadArea
                                    id="corporate-assets-upload"
                                    maxFiles={MAX_CORPORATE_ASSETS}
                                    existingFiles={corporateAssets}
                                    onFilesChange={setCorporateAssets}
                                    title="Corporate Assets"
                                />
                            </Card>

                            <Card title="2. Base Image (Optional)" subtitle="Upload an image to edit, or leave empty to generate from scratch." borderColorClass="border-teal-400">
                                <ImageUploadArea
                                    id="base-image-upload"
                                    maxFiles={1}
                                    existingFiles={baseImage ? [baseImage] : []}
                                    onFilesChange={(files) => setBaseImage(files[0] || null)}
                                    title="Base Image"
                                />
                            </Card>
                            
                            <Card title="3. Product Category" subtitle="Select the product type for better coherence" borderColorClass="border-teal-400">
                                <ProductCategorySelector selectedCategories={selectedCategories} onCategoryChange={handleCategoryChange} />
                            </Card>

                            <Card title="4. Transformation Prompt" subtitle="Describe the scene or the changes you want to make." borderColorClass="border-pink-400">
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g., Two happy dogs in a modern kitchen, with natural morning light..."
                                    className="w-full h-32 p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
                                />
                            </Card>
                            
                             <Card title="5. Style References (Temporal)" subtitle="Define the style of the current generation. (Max: 10)" borderColorClass="border-teal-400">
                                <ImageUploadArea
                                    id="style-references-upload"
                                    maxFiles={MAX_STYLE_REFERENCES}
                                    existingFiles={styleReferences}
                                    onFilesChange={setStyleReferences}
                                    title="Style References"
                                />
                            </Card>
                        </div>

                        {/* Right Column: Controls & Output */}
                        <div className="space-y-8 lg:sticky lg:top-8">
                            <Card title="Generation Controls" borderColorClass="border-gray-300">
                                <div>
                                    <label htmlFor="aspect-ratio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Aspect Ratio</label>
                                    <select
                                        id="aspect-ratio"
                                        value={aspectRatio}
                                        onChange={(e) => setAspectRatio(e.target.value)}
                                        className="w-full p-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500"
                                    >
                                        {Object.entries(ASPECT_RATIOS).map(([name, value]) => (
                                            <option key={value} value={value}>{name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mt-6">
                                    <ActionButton onClick={handleGenerateClick} disabled={isGenerationDisabled} isLoading={isLoading}>
                                        <SparklesIcon /> Generate Image
                                    </ActionButton>
                                </div>
                            </Card>

                            <Card title="Result" borderColorClass="border-gray-300">
                                <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                                    {isLoading && <div className="text-gray-500">Generating...</div>}
                                    {error && <div className="text-red-500 p-4 text-center">{error}</div>}
                                    {generatedImageUrl && <img src={generatedImageUrl} alt="Generated result" className="w-full h-full object-contain rounded-lg" />}
                                    {!isLoading && !error && !generatedImageUrl && <div className="text-gray-500 p-4 text-center">Your generated image will appear here.</div>}
                                </div>
                                {generatedImageUrl && (
                                    <div className="mt-4 flex flex-col sm:flex-row gap-4">
                                        <button onClick={handleRefineClick} className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <RefreshCcwIcon/> Use as Base to Refine
                                        </button>
                                         <ActionButton onClick={handleDownload} disabled={false} isLoading={false} className="bg-pink-500 hover:bg-pink-600 focus:ring-pink-500">
                                            <DownloadIcon /> Download (.png)
                                        </ActionButton>
                                    </div>
                                )}
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
