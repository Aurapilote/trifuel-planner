// Race distance mappings
export const RACE_DISTANCES = {
  XS: { name: "Super Sprint", swim: "400m", bike: "10km", run: "2.5km" },
  S: { name: "Sprint", swim: "750m", bike: "20km", run: "5km" },
  M: { name: "Olympic", swim: "1500m", bike: "40km", run: "10km" },
  L: { name: "Half", swim: "1.9km", bike: "90km", run: "21km" },
  XL: { name: "Full/Ironman", swim: "3.8km", bike: "180km", run: "42km" },
} as const;

export type RaceDistance = keyof typeof RACE_DISTANCES;

// Legacy types (kept for backward compatibility)
export type Sex = "male" | "female" | "other";
export type TrainingVolume = "low" | "medium" | "high";
export type MainGoal = "finish" | "finish strong" | "performance";
export type DietaryPreference = "none" | "vegetarian" | "vegan" | "pescatarian";
export type CookingTime = "<=15min" | "<=30min" | "no limit";
export type BudgetLevel = "low" | "medium";
export type UnitSystem = "metric" | "imperial";
export type CalendarProvider = "Google" | "Apple" | "ICS export";

export interface FormInput {
  // Personal
  sex: Sex;
  age: number;
  height_cm: number;
  weight_kg: number;
  target_weight_kg?: number;

  // Competition
  race_distance: RaceDistance;
  race_date?: string;
  number_of_weeks?: number;
  training_days_per_week: number;
  usual_training_volume: TrainingVolume;
  main_goal: MainGoal;

  // Nutrition preferences
  dietary_preference: DietaryPreference;
  allergies: string;
  disliked_foods: string;
  meals_per_day: 3 | 4 | 5;
  cooking_time: CookingTime;
  budget_level: BudgetLevel;
  unit_system: UnitSystem;

  // Delivery / reminders
  timezone: string;
  preferred_reminder_time: string;
  calendar_provider: CalendarProvider;
}

// New onboarding types
export type OnboardingSex = "Male" | "Female" | "Other";
export type OnboardingRaceDistance = "Sprint" | "Olympic" | "70.3" | "Full" | string; // Custom as string
export type OnboardingDietaryPreference = "None" | "Vegetarian" | "Vegan" | "Pescatarian" | "Other";

export interface OnboardingPayload {
  // Step 1: Personal information
  sex: OnboardingSex;
  age: number;
  heightCm: number;
  weightKg: number;

  // Step 2: Competition details
  raceDistance: OnboardingRaceDistance;
  raceDate: string; // ISO date string
  trainingDaysPerWeek: number;
  swimHours: number;
  bikeHours: number;
  runHours: number;
  weeksUntilRace: number; // Computed

  // Step 3: Nutrition preferences
  dietaryPreference: OnboardingDietaryPreference;
  allergies: string[];
  dislikedFoods: string;
  mealsPerDay: number;

  // Step 4: Reminder time
  reminderTime: string; // HH:MM format
}

export interface Meal {
  type: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  description: string;
}

export interface DayPlan {
  day: number;
  date?: string;
  kcal: number;
  macros: {
    carbs: string;
    protein: string;
    fats: string;
  };
  meals: Meal[];
  hydration_note?: string;
}
