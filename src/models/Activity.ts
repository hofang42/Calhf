import { ObjectId } from './types';

export interface IActivity {
  _id: ObjectId;
  name: string;
  type: string;
  met_value: number;
}

export class Activity implements IActivity {
  _id: ObjectId;
  name: string;
  type: string;
  met_value: number;

  constructor(data: IActivity) {
    this._id = data._id;
    this.name = data.name;
    this.type = data.type;
    this.met_value = data.met_value;
  }

  // Helper methods
  calculateCaloriesBurned(weightKg: number, durationMinutes: number): number {
    // Calories = MET * weight (kg) * duration (hours)
    // MET value is calories burned per kg per hour
    const durationHours = durationMinutes / 60;
    return Math.round(this.met_value * weightKg * durationHours);
  }

  getIntensityLevel(): 'light' | 'moderate' | 'vigorous' {
    if (this.met_value < 3) return 'light';
    if (this.met_value < 6) return 'moderate';
    return 'vigorous';
  }

  // Get recommended duration range in minutes based on intensity
  getRecommendedDuration(): { min: number; max: number } {
    const intensity = this.getIntensityLevel();
    switch (intensity) {
      case 'light':
        return { min: 30, max: 60 };
      case 'moderate':
        return { min: 20, max: 45 };
      case 'vigorous':
        return { min: 15, max: 30 };
    }
  }
}
