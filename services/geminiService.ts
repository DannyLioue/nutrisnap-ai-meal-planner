import { GoogleGenAI, Type } from "@google/genai";
import { FullAnalysisResponse } from "../types";

const MODEL_NAME = "gemini-2.5-flash";

export const analyzeImageAndGeneratePlan = async (base64Image: string): Promise<FullAnalysisResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // We want a structured JSON response.
  // The prompt must be very specific to act as a nutritionist.
  const prompt = `
    你是一位世界级的营养师和私人教练。
    我将提供一张餐食的照片。
    
    任务 1：识别与评估
    - 识别每一种食物/饮料、粗略估算的分量或份数、判断烹调方式。
    - 估算本餐的总热量（kcal）和三大营养素（蛋白质 / 脂肪 / 碳水化合物）。
    - 给出负面风险提示（例如：油太多、简单糖偏高、缺少蔬菜等）。
    - 给出正面亮点（例如：优质蛋白、膳食纤维来源、多彩蔬菜等）。
    - 提供针对性的优化建议。

    任务 2：7 天减脂饮食计划
    - 假设这张照片代表了「用户平时的典型饮食风格」，在不“强行改变用户饮食文化和偏好”的前提下，设计一个「更健康但仍然熟悉」的 7 天饮食计划。
    - 目标人群：办公室人群（25–40 岁），有基础运动习惯，以减脂 + 稍微增肌为目标。
    - 每天总热量控制在「轻度热量缺口」范围内：男性 1800–2100 kcal，女性 1500–1800 kcal。
    - 确保优质蛋白质摄入、高纤维碳水、适量健康脂肪。
    - **所有生成的内容（菜名、描述、建议等）必须使用简体中文。**

    任务 3：购物清单
    - 汇总 7 天菜谱中出现的所有食材。
    - 对相同食材进行合并计数。
    - Categorize items using the strict English Enums provided in the schema below (e.g., 'Protein', 'Vegetable', etc.) so the code can group them correctly. Do NOT translate the category values in the JSON.

    RETURN JSON ONLY matching the following structure. Do not use markdown blocks.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      analysis: {
        type: Type.OBJECT,
        properties: {
          foods: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Food name in Chinese" },
                portion: { type: Type.STRING, description: "Portion size in Chinese" },
                calories: { type: Type.NUMBER },
                cookingMethod: { type: Type.STRING, description: "Cooking method in Chinese" },
                mainNutrient: { type: Type.STRING, description: "Main nutrient in Chinese" },
                suggestion: { type: Type.STRING, description: "Suggestion in Chinese" }
              }
            }
          },
          summary: {
            type: Type.OBJECT,
            properties: {
              totalCalories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              fat: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              negatives: { type: Type.ARRAY, items: { type: Type.STRING } },
              positives: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      },
      mealPlan: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.NUMBER },
            totalCalories: { type: Type.STRING },
            meals: {
              type: Type.OBJECT,
              properties: {
                breakfast: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    calories: { type: Type.STRING },
                    proteinSource: { type: Type.STRING }
                  }
                },
                lunch: {
                   type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    calories: { type: Type.STRING },
                    proteinSource: { type: Type.STRING }
                  }
                },
                dinner: {
                   type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    calories: { type: Type.STRING },
                    proteinSource: { type: Type.STRING }
                  }
                },
                snack: {
                   type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    calories: { type: Type.STRING },
                    proteinSource: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      },
      shoppingList: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Ingredient name in Chinese" },
            quantity: { type: Type.STRING, description: "Quantity in Chinese" },
            category: { type: Type.STRING, enum: ['Protein', 'Vegetable', 'Fruit', 'Grain', 'Spice/Condiment', 'Other'] }
          }
        }
      }
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as FullAnalysisResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};