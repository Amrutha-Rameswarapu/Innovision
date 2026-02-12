
import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle, Bot } from 'lucide-react';
import { analyzeCropImage } from '../services/geminiService';

const ImageAnalysis: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setResult(null);

    try {
      // Remove data:image/jpeg;base64, prefix
      const base64Data = image.split(',')[1];
      const analysis = await analyzeCropImage(base64Data, "Check this crop. Identify any disease, pests, or nutrient deficiencies and provide organic or chemical remedies suitable for Indian conditions.");
      setResult(analysis);
    } catch (error) {
      console.error(error);
      setResult("Sorry, I encountered an error while analyzing the image. Please try again with a clearer photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-green-900 mb-2">Identify Crop Issues</h2>
        <p className="text-green-700">Upload a photo of your crop to diagnose diseases or pest attacks instantly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <div 
            className={`relative aspect-video md:aspect-square bg-white border-2 border-dashed rounded-3xl overflow-hidden flex flex-col items-center justify-center transition-all ${image ? 'border-green-500' : 'border-gray-300 hover:border-green-400'}`}
          >
            {image ? (
              <img src={image} alt="Crop to analyze" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-8">
                <div className="bg-green-50 text-green-600 p-4 rounded-full inline-block mb-4">
                  <Camera size={32} />
                </div>
                <p className="text-gray-600 font-medium mb-2">Take a photo or upload</p>
                <p className="text-gray-400 text-sm">Clear images of leaves or roots work best</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>

          <div className="flex gap-3">
            {!image ? (
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 bg-green-600 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 shadow-sm transition-all active:scale-[0.98]"
              >
                <Upload size={20} /> Upload Photo
              </button>
            ) : (
              <>
                <button 
                  onClick={reset}
                  className="px-6 py-4 rounded-2xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                >
                  Clear
                </button>
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 bg-green-600 text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 shadow-lg transition-all disabled:opacity-50 active:scale-[0.98]"
                >
                  {isAnalyzing ? <><Loader2 size={20} className="animate-spin" /> Analyzing...</> : "Diagnose Issue"}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {isAnalyzing ? (
            <div className="bg-white rounded-3xl p-8 border border-green-100 shadow-sm h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-green-100 border-t-green-600 rounded-full animate-spin"></div>
                {/* Bot component imported from lucide-react */}
                <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">KrishiSahay is inspecting...</h3>
              <p className="text-gray-500 max-w-xs">I'm looking for patterns of pests, fungi, or nutrient deficiencies in your crop photo.</p>
            </div>
          ) : result ? (
            <div className="bg-white rounded-3xl p-6 border border-green-100 shadow-sm h-full overflow-y-auto">
              <div className="flex items-center gap-2 text-green-700 font-bold mb-4 bg-green-50 p-3 rounded-xl">
                <CheckCircle2 size={20} />
                Diagnosis Report
              </div>
              <div className="prose prose-green max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                {result}
              </div>
              <div className="mt-8 p-4 bg-amber-50 rounded-xl flex gap-3 border border-amber-100">
                <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
                <p className="text-sm text-amber-800 italic">Note: These suggestions are AI-generated. For critical issues, please consult with your local Krishi Vigyan Kendra (KVK).</p>
              </div>
            </div>
          ) : (
            <div className="bg-green-50/50 rounded-3xl p-8 border border-dashed border-green-200 h-full flex flex-col items-center justify-center text-center">
              {/* Bot component imported from lucide-react */}
              <Bot className="text-green-200 mb-4" size={64} />
              <h3 className="text-xl font-bold text-green-800 mb-2">Ready to Help</h3>
              <p className="text-green-700/60 max-w-xs">Upload a clear photo to see my expert analysis here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageAnalysis;
