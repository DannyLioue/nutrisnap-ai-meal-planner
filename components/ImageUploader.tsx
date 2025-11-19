import React, { useState } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  isAnalyzing: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isAnalyzing }) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setPreview(base64String);
      
      // Strip metadata header for Gemini API (data:image/jpeg;base64,...)
      const rawBase64 = base64String.split(',')[1];
      onImageSelected(rawBase64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <label 
        htmlFor="meal-upload"
        className={`
          relative flex flex-col items-center justify-center w-full h-64 
          border-2 border-dashed rounded-2xl cursor-pointer 
          transition-all duration-300
          ${preview ? 'border-green-500 bg-stone-50' : 'border-stone-300 bg-white hover:bg-stone-50'}
          ${isAnalyzing ? 'opacity-50 cursor-wait' : ''}
        `}
      >
        {preview ? (
          <img 
            src={preview} 
            alt="Meal Preview" 
            className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-90" 
          />
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-stone-500">
            <div className="bg-green-50 p-4 rounded-full mb-3">
              <Upload className="w-8 h-8 text-green-600" />
            </div>
            <p className="mb-2 text-sm font-semibold">
              <span className="text-green-600">点击上传</span> 或拖拽图片文件到这里
            </p>
            <p className="text-xs text-stone-400">
              拍摄您的餐食照片 (JPG, PNG)
            </p>
          </div>
        )}
        <input 
          id="meal-upload" 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
          disabled={isAnalyzing}
        />
      </label>
      
      {isAnalyzing && (
         <div className="mt-4 flex items-center justify-center gap-2 text-green-700 font-medium animate-pulse">
            <ImageIcon className="w-5 h-5" />
            <span>AI 营养师正在分析您的餐食...</span>
         </div>
      )}
    </div>
  );
};