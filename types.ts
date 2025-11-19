export enum NutrientType {
  PROTEIN = 'Protein',
  FAT = 'Fat',
  CARBS = 'Carbs'
}

export interface FoodItem {
  name: string;
  portion: string;
  calories: number;
  cookingMethod: string;
  mainNutrient: string;
  suggestion: string;
}

export interface NutritionSummary {
  totalCalories: number;
  protein: number;
  fat: number;
  carbs: number;
  negatives: string[];
  positives: string[];
}

export interface MealAnalysis {
  foods: FoodItem[];
  summary: NutritionSummary;
}

export interface MealPlanItem {
  name: string;
  description: string;
  calories: string;
  proteinSource: string;
}

export interface DailyPlan {
  day: number;
  totalCalories: string;
  meals: {
    breakfast: MealPlanItem;
    lunch: MealPlanItem;
    dinner: MealPlanItem;
    snack?: MealPlanItem;
  };
}

export interface ShoppingItem {
  name: string;
  quantity: string;
  category: 'Protein' | 'Vegetable' | 'Fruit' | 'Grain' | 'Spice/Condiment' | 'Other';
  checked?: boolean;
}

export interface FullAnalysisResponse {
  analysis: MealAnalysis;
  mealPlan: DailyPlan[];
  shoppingList: ShoppingItem[];
}
