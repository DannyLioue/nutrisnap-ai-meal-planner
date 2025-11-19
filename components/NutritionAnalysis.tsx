import React from 'react';
import { MealAnalysis } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AlertCircle, CheckCircle2, Flame } from 'lucide-react';

interface NutritionAnalysisProps {
  data: MealAnalysis;
}

export const NutritionAnalysis: React.FC<NutritionAnalysisProps> = ({ data }) => {
  const macroData = [
    { name: '蛋白质', value: data.summary.protein, color: '#22c55e' }, // green-500
    { name: '脂肪', value: data.summary.fat, color: '#eab308' },    // yellow-500
    { name: '碳水', value: data.summary.carbs, color: '#3b82f6' },  // blue-500
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 animate-fade-in">
      {/* Left Col: Scorecard & Macros */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
           <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
             <Flame className="w-5 h-5 text-orange-500" /> 
             营养素概览
           </h3>
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={macroData}
                   cx="50%"
                   cy="50%"
                   innerRadius={40}
                   outerRadius={70}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {macroData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip />
                 <Legend verticalAlign="bottom" height={36}/>
               </PieChart>
             </ResponsiveContainer>
           </div>
           <div className="text-center mt-2">
             <span className="text-3xl font-black text-stone-800">{data.summary.totalCalories}</span>
             <span className="text-stone-500 text-sm ml-1">千卡 (kcal)</span>
           </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6">
           <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-3">膳食点评</h3>
           
           {data.summary.positives.length > 0 && (
             <div className="mb-4">
               <div className="flex items-center gap-2 mb-2 text-green-700 font-semibold text-sm">
                 <CheckCircle2 className="w-4 h-4" /> 正面亮点
               </div>
               <ul className="text-sm text-stone-600 list-disc pl-5 space-y-1">
                 {data.summary.positives.map((pos, i) => <li key={i}>{pos}</li>)}
               </ul>
             </div>
           )}

            {data.summary.negatives.length > 0 && (
             <div>
               <div className="flex items-center gap-2 mb-2 text-red-700 font-semibold text-sm">
                 <AlertCircle className="w-4 h-4" /> 风险提示
               </div>
               <ul className="text-sm text-stone-600 list-disc pl-5 space-y-1">
                 {data.summary.negatives.map((neg, i) => <li key={i}>{neg}</li>)}
               </ul>
             </div>
           )}
        </div>
      </div>

      {/* Right Col: Food Table */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100">
          <h3 className="text-lg font-bold text-stone-800">餐食构成详解</h3>
          <p className="text-sm text-stone-500">识别到的食物列表及优化建议</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="px-6 py-3 font-semibold">食物名称</th>
                <th className="px-6 py-3 font-semibold">估算分量</th>
                <th className="px-6 py-3 font-semibold">热量 (kcal)</th>
                <th className="px-6 py-3 font-semibold">分析与建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {data.foods.map((food, idx) => (
                <tr key={idx} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-stone-900">{food.name}</div>
                    <div className="text-xs text-stone-500">{food.cookingMethod}</div>
                  </td>
                  <td className="px-6 py-4 text-stone-600">{food.portion}</td>
                  <td className="px-6 py-4 font-semibold text-stone-800">{food.calories}</td>
                  <td className="px-6 py-4">
                    <div className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-md inline-block mb-1">
                      {food.suggestion}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};