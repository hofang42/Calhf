// Enums
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

export enum ActivityLevel {
  SEDENTARY = 'sedentary',
  LIGHTLY_ACTIVE = 'lightly_active',
  MODERATELY_ACTIVE = 'moderately_active',
  VERY_ACTIVE = 'very_active',
  EXTRA_ACTIVE = 'extra_active',
}

// Common types
export type ObjectId = string;

export interface Nutrients {
  calories: number;
  protein_grams: number;
  carbs_grams: number;
  fat_grams: number;
}

export interface FoodLogItem {
  food_id: ObjectId;
  serving_size: number;
  nutrients: Nutrients;
}

export interface DailyFoodLog {
  breakfast: FoodLogItem[];
  lunch: FoodLogItem[];
  dinner: FoodLogItem[];
  snacks: FoodLogItem[];
}

export interface ActivityLogItem {
  activity_id: ObjectId;
  duration_minutes: number;
  calories_burned: number;
}

export interface DailySummary {
  total_calories_in: number;
  total_calories_out: number;
  total_protein_in: number;
  net_calories: number;
}
