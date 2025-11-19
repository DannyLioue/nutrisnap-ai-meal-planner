import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { NutritionAnalysis } from './components/NutritionAnalysis';
import { MealPlan } from './components/MealPlan';
import { ShoppingList } from './components/ShoppingList';
import { analyzeImageAndGeneratePlan } from './services/geminiService';
import { FullAnalysisResponse } from './types';
import { ChefHat, Leaf } from 'lucide-react';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState<FullAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (base64: string) => {
    setIsAnalyzing(true);
    setError(null);
    setData(null);

    try {
      const result = await analyzeImageAndGeneratePlan(base64);
      setData(result);
    } catch (e) {
      setError("哎呀！AI 厨师没能认出这顿饭。请尝试拍一张更清晰的照片。");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero / Header */}
      <header className="bg-white border-b border-stone-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-1.5 rounded-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-stone-800">NutriSnap</h1>
          </div>
          <div className="text-sm font-medium text-stone-500 hidden md:block">
             AI 智能营养师
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        
        {!data && (
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-800 mb-4 tracking-tight">
              上传餐食照片 <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                定制您的专属健康计划
              </span>
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg mb-8">
              只需上传一张午餐照片，我们就能分析营养成分，提供改进建议，并为您量身定制口味相符的 7 天减脂食谱。
            </p>
          </div>
        )}

        <ImageUploader 
          onImageSelected={handleImageUpload} 
          isAnalyzing={isAnalyzing} 
        />

        {error && (
          <div className="max-w-xl mx-auto p-4 bg-red-50 text-red-600 rounded-xl text-center border border-red-100 mb-8">
            {error}
          </div>
        )}

        {data && (
          <div className="space-y-16">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-green-500 rounded-full"></div>
                <h2 className="text-2xl font-bold text-stone-800">餐食营养分析</h2>
              </div>
              <NutritionAnalysis data={data.analysis} />
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-amber-500 rounded-full"></div>
                <h2 className="text-2xl font-bold text-stone-800">7 天减脂蜕变计划</h2>
              </div>
              <MealPlan plan={data.mealPlan} />
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-1 bg-indigo-500 rounded-full"></div>
                <h2 className="text-2xl font-bold text-stone-800">智能采购清单</h2>
              </div>
              <ShoppingList items={data.shoppingList} />
            </section>
            
            <div className="text-center pt-10 border-t border-stone-200">
               <button 
                 onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                 className="text-stone-400 hover:text-stone-600 text-sm font-semibold flex items-center justify-center gap-2 mx-auto"
               >
                 <ChefHat className="w-4 h-4" />
                 分析下一顿餐食
               </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;