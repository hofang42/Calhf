import { ObjectId, Gender, ActivityLevel } from './types';

export interface UserProfile {
  name: string;
  date_of_birth: Date;
  gender: Gender;
  height_cm: number;
  weight_kg: number;
  activity_level: ActivityLevel;
}

export interface UserGoals {
  calorie_in: number;
  calorie_out: number;
  protein_grams: number;
  water_ml: number;
}

export interface IUser {
  _id: ObjectId;
  email: string;
  password_hash: string;
  profile: UserProfile;
  goals: UserGoals;
  created_at: Date;
}

export class User implements IUser {
  _id: ObjectId;
  email: string;
  password_hash: string;
  profile: UserProfile;
  goals: UserGoals;
  created_at: Date;

  constructor(data: IUser) {
    this._id = data._id;
    this.email = data.email;
    this.password_hash = data.password_hash;
    this.profile = data.profile;
    this.goals = data.goals;
    this.created_at = data.created_at;
  }

  // Helper methods
  calculateBMI(): number {
    const heightInMeters = this.profile.height_cm / 100;
    return this.profile.weight_kg / (heightInMeters * heightInMeters);
  }

  calculateDailyCalorieNeeds(): number {
    // Basic BMR calculation using Harris-Benedict equation
    let bmr: number;
    if (this.profile.gender === Gender.MALE) {
      bmr =
        88.362 +
        13.397 * this.profile.weight_kg +
        4.799 * this.profile.height_cm -
        5.677 * this.getAge();
    } else {
      bmr =
        447.593 +
        9.247 * this.profile.weight_kg +
        3.098 * this.profile.height_cm -
        4.33 * this.getAge();
    }

    // Apply activity level multiplier
    const activityMultipliers = {
      [ActivityLevel.SEDENTARY]: 1.2,
      [ActivityLevel.LIGHTLY_ACTIVE]: 1.375,
      [ActivityLevel.MODERATELY_ACTIVE]: 1.55,
      [ActivityLevel.VERY_ACTIVE]: 1.725,
      [ActivityLevel.EXTRA_ACTIVE]: 1.9,
    };

    return Math.round(bmr * activityMultipliers[this.profile.activity_level]);
  }

  private getAge(): number {
    const today = new Date();
    const birthDate = new Date(this.profile.date_of_birth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }
}
