import { ObjectId, DailyFoodLog, ActivityLogItem, DailySummary } from './types';

export interface IDailyRecord {
  _id: ObjectId;
  user_id: ObjectId;
  date: Date;
  food_log: DailyFoodLog;
  activity_log: ActivityLogItem[];
  water_intake_ml: number;
  summary: DailySummary;
}

export class DailyRecord implements IDailyRecord {
  _id: ObjectId;
  user_id: ObjectId;
  date: Date;
  food_log: DailyFoodLog;
  activity_log: ActivityLogItem[];
  water_intake_ml: number;
  summary: DailySummary;

  constructor(data: IDailyRecord) {
    this._id = data._id;
    this.user_id = data.user_id;
    this.date = new Date(data.date);
    this.food_log = data.food_log;
    this.activity_log = data.activity_log;
    this.water_intake_ml = data.water_intake_ml;
    this.summary = data.summary;
  }

  // Helper methods
  calculateTotalCaloriesIn(): number {
    const meals = Object.values(this.food_log);
    return meals.reduce((total, meal) => {
      return (
        total +
        meal.reduce((mealTotal: number, item: any) => {
          return mealTotal + item.nutrients.calories;
        }, 0)
      );
    }, 0);
  }

  calculateTotalCaloriesOut(): number {
    return this.activity_log.reduce((total, activity) => {
      return total + activity.calories_burned;
    }, 0);
  }

  calculateNetCalories(): number {
    return this.calculateTotalCaloriesIn() - this.calculateTotalCaloriesOut();
  }

  calculateTotalProtein(): number {
    const meals = Object.values(this.food_log);
    return meals.reduce((total, meal) => {
      return (
        total +
        meal.reduce((mealTotal: number, item: any) => {
          return mealTotal + item.nutrients.protein_grams;
        }, 0)
      );
    }, 0);
  }

  getWaterIntakePercentage(targetMl: number): number {
    return Math.round((this.water_intake_ml / targetMl) * 100);
  }

  getMealDistribution(): { [key: string]: number } {
    const distribution: { [key: string]: number } = {};
    for (const [meal, items] of Object.entries(this.food_log)) {
      distribution[meal] = items.reduce((total: number, item: any) => {
        return total + item.nutrients.calories;
      }, 0);
    }
    return distribution;
  }

  updateSummary(): void {
    this.summary = {
      total_calories_in: this.calculateTotalCaloriesIn(),
      total_calories_out: this.calculateTotalCaloriesOut(),
      total_protein_in: this.calculateTotalProtein(),
      net_calories: this.calculateNetCalories(),
    };
  }
}
