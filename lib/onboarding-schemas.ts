import { z } from "zod";

// Step 1: Personal Information
export const personalInfoSchema = z.object({
  sex: z.enum(["Male", "Female", "Other"]),
  age: z
    .number()
    .int()
    .min(15, "Age must be at least 15")
    .max(90, "Age must be at most 90"),
  heightCm: z
    .number()
    .int()
    .min(100, "Height must be at least 100 cm")
    .max(220, "Height must be at most 220 cm"),
  weightKg: z
    .number()
    .min(30, "Weight must be at least 30 kg")
    .max(150, "Weight must be at most 150 kg")
    .step(0.5, "Weight must be in 0.5 kg increments"),
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;

// Step 2: Competition Details
export const competitionDetailsSchema = z
  .object({
    raceDistance: z.string().min(1, "Race distance is required"),
    raceDate: z.string().min(1, "Race date is required"),
    trainingDaysPerWeek: z
      .number()
      .int()
      .min(1, "Training days must be at least 1")
      .max(14, "Training days must be at most 14"),
    swimHours: z
      .number()
      .min(0, "Swim hours cannot be negative")
      .max(20, "Swim hours must be at most 20")
      .step(0.5, "Hours must be in 0.5 hour increments"),
    bikeHours: z
      .number()
      .min(0, "Bike hours cannot be negative")
      .max(20, "Bike hours must be at most 20")
      .step(0.5, "Hours must be in 0.5 hour increments"),
    runHours: z
      .number()
      .min(0, "Run hours cannot be negative")
      .max(20, "Run hours must be at most 20")
      .step(0.5, "Hours must be in 0.5 hour increments"),
    weeksUntilRace: z.number().int().min(0),
  })
  .refine(
    (data) => {
      const raceDate = new Date(data.raceDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return raceDate > today;
    },
    {
      message: "Race date must be in the future",
      path: ["raceDate"],
    }
  );

export type CompetitionDetails = z.infer<typeof competitionDetailsSchema>;

// Step 3: Nutrition Preferences
export const nutritionPreferencesSchema = z.object({
  dietaryPreference: z.enum([
    "None",
    "Vegetarian",
    "Vegan",
    "Pescatarian",
    "Other",
  ]),
  allergies: z.array(z.string()),
  dislikedFoods: z.string().optional(),
  mealsPerDay: z
    .number()
    .int()
    .min(2, "Meals per day must be at least 2")
    .max(6, "Meals per day must be at most 6"),
});

export type NutritionPreferences = z.infer<typeof nutritionPreferencesSchema>;

// Step 4: Reminder Time
export const reminderTimeSchema = z.object({
  reminderTime: z.string().regex(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, {
    message: "Time must be in HH:MM format (24-hour)",
  }),
});

export type ReminderTime = z.infer<typeof reminderTimeSchema>;

// Combined schema
export const onboardingSchema = personalInfoSchema
  .merge(competitionDetailsSchema)
  .merge(nutritionPreferencesSchema)
  .merge(reminderTimeSchema);

export type OnboardingData = z.infer<typeof onboardingSchema>;

