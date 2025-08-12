import { ObjectId, Nutrients } from './types';

export interface IFood {
  _id: ObjectId;
  name: string;
  serving_unit: string;
  serving_size: number;
  nutrients: Nutrients;
  is_verified: boolean;
  created_by?: ObjectId;
}

export class Food implements IFood {
  _id: ObjectId;
  name: string;
  serving_unit: string;
  serving_size: number;
  nutrients: Nutrients;
  is_verified: boolean;
  created_by?: ObjectId;

  constructor(data: IFood) {
    this._id = data._id;
    this.name = data.name;
    this.serving_unit = data.serving_unit;
    this.serving_size = data.serving_size;
    this.nutrients = data.nutrients;
    this.is_verified = data.is_verified;
    this.created_by = data.created_by;
  }

  // Helper methods
  calculateNutrientsForServing(servingSize: number): Nutrients {
    const multiplier = servingSize / this.serving_size;
    return {
      calories: this.nutrients.calories * multiplier,
      protein_grams: this.nutrients.protein_grams * multiplier,
      carbs_grams: this.nutrients.carbs_grams * multiplier,
      fat_grams: this.nutrients.fat_grams * multiplier,
    };
  }

  getCaloriesPerServing(): number {
    return this.nutrients.calories;
  }

  getMacroRatio(): { protein: number; carbs: number; fat: number } {
    const total =
      this.nutrients.protein_grams +
      this.nutrients.carbs_grams +
      this.nutrients.fat_grams;
    return {
      protein: Math.round((this.nutrients.protein_grams / total) * 100),
      carbs: Math.round((this.nutrients.carbs_grams / total) * 100),
      fat: Math.round((this.nutrients.fat_grams / total) * 100),
    };
  }
}
