import React, { useState } from 'react';
import { DailyPlan } from '../types';
import { Sun, Moon, Coffee, Apple } from 'lucide-react';

interface MealPlanProps {
  plan: DailyPlan[];
}

export const MealPlan: React.FC<MealPlanProps> = ({ plan }) => {
  const [activeDay, setActiveDay] = useState(1);

  const currentDay = plan.find(p => p.day === activeDay) || plan[0];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden mb-12">
      <div className="p-6 border-b border-stone-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-stone-800">7 天健康减脂计划</h2>
          <p className="text-sm text-stone-500">基于您的口味偏好定制，专为上班族优化。</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {plan.map((p) => (
            <button
              key={p.day}
              onClick={() => setActiveDay(p.day)}
              className={`
                px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all
                ${activeDay === p.day 
                  ? 'bg-green-600 text-white shadow-md shadow-green-200' 
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}
              `}
            >
              第 {p.day} 天
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 bg-stone-50/30">
        <div className="flex items-center justify-between mb-6">
           <span className="text-xs font-bold uppercase tracking-widest text-stone-400">单日总摄入目标</span>
           <span className="text-lg font-bold text-green-700">{currentDay.totalCalories}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Breakfast */}
          <MealCard 
            icon={<Coffee className="w-5 h-5 text-amber-600" />}
            title="早餐"
            meal={currentDay.meals.breakfast}
            color="bg-amber-50 border-amber-100"
          />
          
          {/* Lunch */}
          <MealCard 
            icon={<Sun className="w-5 h-5 text-orange-600" />}
            title="午餐"
            meal={currentDay.meals.lunch}
            color="bg-orange-50 border-orange-100"
          />

          {/* Dinner */}
          <MealCard 
            icon={<Moon className="w-5 h-5 text-indigo-600" />}
            title="晚餐"
            meal={currentDay.meals.dinner}
            color="bg-indigo-50 border-indigo-100"
          />

          {/* Snack */}
          {currentDay.meals.snack && (
             <MealCard 
             icon={<Apple className="w-5 h-5 text-pink-600" />}
             title="加餐"
             meal={currentDay.meals.snack}
             color="bg-pink-50 border-pink-100"
           />
          )}
        </div>
      </div>
    </div>
  );
};

const MealCard = ({ icon, title, meal, color }: { icon: React.ReactNode, title: string, meal: any, color: string }) => (
  <div className={`p-5 rounded-xl border ${color} h-full flex flex-col`}>
    <div className="flex items-center gap-2 mb-3 opacity-80">
      {icon}
      <span className="font-bold text-stone-700 uppercase text-xs tracking-wide">{title}</span>
    </div>
    <h4 className="text-md font-bold text-stone-900 mb-1 leading-tight">{meal.name}</h4>
    <p className="text-xs text-stone-600 mb-3 flex-grow">{meal.description}</p>
    <div className="mt-auto pt-3 border-t border-stone-200/60 flex justify-between items-end">
      <span className="text-xs font-semibold text-stone-500">{meal.calories}</span>
      <span className="text-[10px] font-medium px-2 py-1 bg-white rounded-md text-stone-500 border border-stone-100 shadow-sm">
        {meal.proteinSource}
      </span>
    </div>
  </div>
);