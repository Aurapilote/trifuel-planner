import { FormInput, DayPlan } from "./types";

/**
 * Generates a fake nutrition plan based on user inputs.
 * This is placeholder logic - will be replaced with real sports nutrition rules later.
 */
export function generateNutritionPlan(input: FormInput): DayPlan[] {
  // Calculate base calories using simple heuristic
  let baseKcal = 30 * input.weight_kg;

  // Adjust for race distance
  if (input.race_distance === "L" || input.race_distance === "XL") {
    baseKcal += 400;
  }

  // Adjust for training volume
  if (input.usual_training_volume === "high") {
    baseKcal += 250;
  }

  // Round to nearest 50
  const dailyKcal = Math.round(baseKcal / 50) * 50;

  // Calculate macros (simple distribution)
  // Carbs: 50%, Protein: 25%, Fats: 25%
  const carbsKcal = dailyKcal * 0.5;
  const proteinKcal = dailyKcal * 0.25;
  const fatsKcal = dailyKcal * 0.25;

  // Convert to grams (4 kcal/g for carbs and protein, 9 kcal/g for fats)
  const carbsG = Math.round(carbsKcal / 4);
  const proteinG = Math.round(proteinKcal / 4);
  const fatsG = Math.round(fatsKcal / 9);

  // Generate 7 days of meals
  const plans: DayPlan[] = [];

  for (let day = 1; day <= 7; day++) {
    const meals: DayPlan["meals"] = [];

    // Generate breakfast
    meals.push({
      type: "breakfast",
      name: getBreakfastName(day, input.dietary_preference),
      description: getBreakfastDescription(input.dietary_preference, input.cooking_time),
    });

    // Generate lunch
    meals.push({
      type: "lunch",
      name: getLunchName(day, input.dietary_preference),
      description: getLunchDescription(input.dietary_preference, input.cooking_time),
    });

    // Generate snack
    meals.push({
      type: "snack",
      name: getSnackName(day),
      description: getSnackDescription(),
    });

    // Generate dinner
    meals.push({
      type: "dinner",
      name: getDinnerName(day, input.dietary_preference),
      description: getDinnerDescription(input.dietary_preference, input.cooking_time),
    });

    plans.push({
      day,
      kcal: dailyKcal,
      macros: {
        carbs: `${carbsG}g`,
        protein: `${proteinG}g`,
        fats: `${fatsG}g`,
      },
      meals,
      hydration_note: getHydrationNote(input.training_days_per_week),
    });
  }

  return plans;
}

// Simple meal name generators based on day and preferences
function getBreakfastName(day: number, preference: string): string {
  const options = {
    none: ["Oatmeal with berries", "Greek yogurt bowl", "Scrambled eggs with toast", "Smoothie bowl", "Avocado toast", "Breakfast burrito", "Protein pancakes"],
    vegetarian: ["Oatmeal with berries", "Greek yogurt bowl", "Scrambled eggs with toast", "Smoothie bowl", "Avocado toast", "Breakfast burrito", "Protein pancakes"],
    vegan: ["Oatmeal with berries", "Smoothie bowl", "Avocado toast", "Chia pudding", "Tofu scramble", "Fruit bowl", "Vegan pancakes"],
    pescatarian: ["Oatmeal with berries", "Greek yogurt bowl", "Scrambled eggs with toast", "Smoked salmon toast", "Smoothie bowl", "Avocado toast", "Breakfast burrito"],
  };
  const meals = options[preference as keyof typeof options] || options.none;
  return meals[(day - 1) % meals.length];
}

function getLunchName(day: number, preference: string): string {
  const options = {
    none: ["Grilled chicken salad", "Quinoa bowl", "Turkey wrap", "Pasta with vegetables", "Rice and beans", "Sandwich platter", "Soup and salad"],
    vegetarian: ["Quinoa bowl", "Vegetable wrap", "Pasta with vegetables", "Rice and beans", "Hummus bowl", "Soup and salad", "Stir fry"],
    vegan: ["Quinoa bowl", "Vegetable wrap", "Pasta with vegetables", "Rice and beans", "Hummus bowl", "Soup and salad", "Stir fry"],
    pescatarian: ["Grilled fish salad", "Quinoa bowl", "Salmon wrap", "Pasta with vegetables", "Rice and beans", "Soup and salad", "Fish tacos"],
  };
  const meals = options[preference as keyof typeof options] || options.none;
  return meals[(day - 1) % meals.length];
}

function getDinnerName(day: number, preference: string): string {
  const options = {
    none: ["Grilled chicken with vegetables", "Salmon with rice", "Beef stir fry", "Pasta primavera", "Turkey meatballs", "Roasted vegetables", "Pork tenderloin"],
    vegetarian: ["Vegetable stir fry", "Lentil curry", "Pasta primavera", "Stuffed peppers", "Roasted vegetables", "Vegetable lasagna", "Bean chili"],
    vegan: ["Vegetable stir fry", "Lentil curry", "Pasta primavera", "Stuffed peppers", "Roasted vegetables", "Vegetable curry", "Bean chili"],
    pescatarian: ["Grilled fish with vegetables", "Salmon with rice", "Fish tacos", "Pasta with seafood", "Shrimp stir fry", "Roasted vegetables", "Tuna steak"],
  };
  const meals = options[preference as keyof typeof options] || options.none;
  return meals[(day - 1) % meals.length];
}

function getSnackName(day: number): string {
  const snacks = ["Apple with nut butter", "Protein bar", "Greek yogurt", "Trail mix", "Banana smoothie", "Rice cakes", "Nuts and dried fruit"];
  return snacks[(day - 1) % snacks.length];
}

function getBreakfastDescription(preference: string, cookingTime: string): string {
  if (cookingTime === "<=15min") {
    return "Quick and easy preparation, ready in 15 minutes or less.";
  } else if (cookingTime === "<=30min") {
    return "Simple preparation, ready in 30 minutes or less.";
  }
  return "Full preparation with time for cooking.";
}

function getLunchDescription(preference: string, cookingTime: string): string {
  if (cookingTime === "<=15min") {
    return "Quick assembly or minimal cooking required.";
  } else if (cookingTime === "<=30min") {
    return "Moderate preparation time, perfect for meal prep.";
  }
  return "Can be prepared ahead or cooked fresh.";
}

function getDinnerDescription(preference: string, cookingTime: string): string {
  if (cookingTime === "<=15min") {
    return "One-pan or quick-cook option.";
  } else if (cookingTime === "<=30min") {
    return "Balanced meal ready in about 30 minutes.";
  }
  return "Full dinner with all accompaniments.";
}

function getSnackDescription(): string {
  return "Quick energy boost to support your training.";
}

function getHydrationNote(trainingDays: number): string {
  if (trainingDays >= 7) {
    return "Aim for 3-4L of water daily. Include electrolytes on training days.";
  } else if (trainingDays >= 5) {
    return "Aim for 2.5-3L of water daily. Add electrolytes 30min before and during intense sessions.";
  }
  return "Aim for 2-2.5L of water daily. Hydrate well before and after workouts.";
}

