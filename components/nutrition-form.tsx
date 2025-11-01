"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormInput, RACE_DISTANCES } from "@/lib/types";
import { generateNutritionPlan } from "@/lib/plan";
import { DayPlan } from "@/lib/types";

export function NutritionForm() {
  const [formData, setFormData] = useState<Partial<FormInput>>({
    unit_system: "metric",
    meals_per_day: 4,
  });
  const [plan, setPlan] = useState<DayPlan[] | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required personal fields
    if (!formData.sex) newErrors.sex = "Required";
    if (!formData.age || formData.age < 1) newErrors.age = "Required";
    if (!formData.height_cm || formData.height_cm < 1) newErrors.height_cm = "Required";
    if (!formData.weight_kg || formData.weight_kg < 1) newErrors.weight_kg = "Required";

    // Required competition fields
    if (!formData.race_distance) newErrors.race_distance = "Required";
    if (!formData.race_date && !formData.number_of_weeks) {
      newErrors.race_date = "Provide either race date or number of weeks";
    }
    if (!formData.training_days_per_week || formData.training_days_per_week < 1 || formData.training_days_per_week > 10) {
      newErrors.training_days_per_week = "Required (1-10)";
    }
    if (!formData.usual_training_volume) newErrors.usual_training_volume = "Required";
    if (!formData.main_goal) newErrors.main_goal = "Required";

    // Required nutrition fields
    if (!formData.dietary_preference) newErrors.dietary_preference = "Required";
    if (!formData.meals_per_day) newErrors.meals_per_day = "Required";
    if (!formData.cooking_time) newErrors.cooking_time = "Required";
    if (!formData.budget_level) newErrors.budget_level = "Required";

    // Required delivery fields
    if (!formData.timezone) newErrors.timezone = "Required";
    if (!formData.preferred_reminder_time) newErrors.preferred_reminder_time = "Required";
    if (!formData.calendar_provider) newErrors.calendar_provider = "Required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fullFormData = formData as FormInput;
    const generatedPlan = generateNutritionPlan(fullFormData);
    setPlan(generatedPlan);

    // Scroll to results
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const updateField = (field: keyof FormInput, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Create Your Nutrition Plan</CardTitle>
          <CardDescription>
            Fill in the details below to generate your personalized triathlon nutrition plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sex">Sex *</Label>
                  <Select
                    value={formData.sex || ""}
                    onValueChange={(value) => updateField("sex", value)}
                  >
                    <SelectTrigger id="sex">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.sex && <p className="text-sm text-destructive">{errors.sex}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age || ""}
                    onChange={(e) => updateField("age", parseInt(e.target.value) || 0)}
                    min="1"
                  />
                  {errors.age && <p className="text-sm text-destructive">{errors.age}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height_cm">Height (cm) *</Label>
                  <Input
                    id="height_cm"
                    type="number"
                    value={formData.height_cm || ""}
                    onChange={(e) => updateField("height_cm", parseFloat(e.target.value) || 0)}
                    min="1"
                  />
                  {errors.height_cm && <p className="text-sm text-destructive">{errors.height_cm}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight_kg">Current Weight (kg) *</Label>
                  <Input
                    id="weight_kg"
                    type="number"
                    value={formData.weight_kg || ""}
                    onChange={(e) => updateField("weight_kg", parseFloat(e.target.value) || 0)}
                    min="1"
                    step="0.1"
                  />
                  {errors.weight_kg && <p className="text-sm text-destructive">{errors.weight_kg}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target_weight_kg">Target Weight (kg) - Optional</Label>
                  <Input
                    id="target_weight_kg"
                    type="number"
                    value={formData.target_weight_kg || ""}
                    onChange={(e) => updateField("target_weight_kg", parseFloat(e.target.value) || undefined)}
                    min="1"
                    step="0.1"
                  />
                </div>
              </div>
            </div>

            {/* Competition Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Competition Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="race_distance">Race Distance *</Label>
                  <Select
                    value={formData.race_distance || ""}
                    onValueChange={(value) => updateField("race_distance", value)}
                  >
                    <SelectTrigger id="race_distance">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(RACE_DISTANCES).map(([key, value]) => (
                        <SelectItem key={key} value={key}>
                          {key} ({value.name}) - {value.swim} / {value.bike} / {value.run}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.race_distance && <p className="text-sm text-destructive">{errors.race_distance}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="race_date">Race Date - Optional</Label>
                  <Input
                    id="race_date"
                    type="date"
                    value={formData.race_date || ""}
                    onChange={(e) => updateField("race_date", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="number_of_weeks">Number of Weeks - Optional</Label>
                  <Input
                    id="number_of_weeks"
                    type="number"
                    value={formData.number_of_weeks || ""}
                    onChange={(e) => updateField("number_of_weeks", parseInt(e.target.value) || undefined)}
                    min="1"
                  />
                  {errors.race_date && <p className="text-sm text-destructive">{errors.race_date}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="training_days_per_week">Training Days per Week *</Label>
                  <Input
                    id="training_days_per_week"
                    type="number"
                    value={formData.training_days_per_week || ""}
                    onChange={(e) => updateField("training_days_per_week", parseInt(e.target.value) || 0)}
                    min="1"
                    max="10"
                  />
                  {errors.training_days_per_week && <p className="text-sm text-destructive">{errors.training_days_per_week}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="usual_training_volume">Usual Training Volume *</Label>
                  <Select
                    value={formData.usual_training_volume || ""}
                    onValueChange={(value) => updateField("usual_training_volume", value)}
                  >
                    <SelectTrigger id="usual_training_volume">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.usual_training_volume && <p className="text-sm text-destructive">{errors.usual_training_volume}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="main_goal">Main Goal *</Label>
                  <Select
                    value={formData.main_goal || ""}
                    onValueChange={(value) => updateField("main_goal", value)}
                  >
                    <SelectTrigger id="main_goal">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="finish">Finish</SelectItem>
                      <SelectItem value="finish strong">Finish Strong</SelectItem>
                      <SelectItem value="performance">Performance</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.main_goal && <p className="text-sm text-destructive">{errors.main_goal}</p>}
                </div>
              </div>
            </div>

            {/* Nutrition Preferences Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Nutrition Preferences</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dietary_preference">Dietary Preference *</Label>
                  <Select
                    value={formData.dietary_preference || ""}
                    onValueChange={(value) => updateField("dietary_preference", value)}
                  >
                    <SelectTrigger id="dietary_preference">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="pescatarian">Pescatarian</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.dietary_preference && <p className="text-sm text-destructive">{errors.dietary_preference}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies (comma separated)</Label>
                  <Input
                    id="allergies"
                    type="text"
                    value={formData.allergies || ""}
                    onChange={(e) => updateField("allergies", e.target.value)}
                    placeholder="e.g., peanuts, shellfish"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="disliked_foods">Disliked Foods</Label>
                  <Input
                    id="disliked_foods"
                    type="text"
                    value={formData.disliked_foods || ""}
                    onChange={(e) => updateField("disliked_foods", e.target.value)}
                    placeholder="Foods you'd prefer to avoid"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meals_per_day">Meals per Day *</Label>
                  <Select
                    value={formData.meals_per_day?.toString() || ""}
                    onValueChange={(value) => updateField("meals_per_day", parseInt(value) as 3 | 4 | 5)}
                  >
                    <SelectTrigger id="meals_per_day">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.meals_per_day && <p className="text-sm text-destructive">{errors.meals_per_day}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cooking_time">Cooking Time *</Label>
                  <Select
                    value={formData.cooking_time || ""}
                    onValueChange={(value) => updateField("cooking_time", value)}
                  >
                    <SelectTrigger id="cooking_time">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="<=15min">≤15 minutes</SelectItem>
                      <SelectItem value="<=30min">≤30 minutes</SelectItem>
                      <SelectItem value="no limit">No limit</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.cooking_time && <p className="text-sm text-destructive">{errors.cooking_time}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget_level">Budget Level *</Label>
                  <Select
                    value={formData.budget_level || ""}
                    onValueChange={(value) => updateField("budget_level", value)}
                  >
                    <SelectTrigger id="budget_level">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.budget_level && <p className="text-sm text-destructive">{errors.budget_level}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit_system">Unit System</Label>
                  <Select
                    value={formData.unit_system || "metric"}
                    onValueChange={(value) => updateField("unit_system", value)}
                  >
                    <SelectTrigger id="unit_system">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metric">Metric</SelectItem>
                      <SelectItem value="imperial">Imperial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Delivery / Reminders Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Delivery & Reminders</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone *</Label>
                  <Input
                    id="timezone"
                    type="text"
                    value={formData.timezone || ""}
                    onChange={(e) => updateField("timezone", e.target.value)}
                    placeholder="e.g., America/New_York"
                  />
                  {errors.timezone && <p className="text-sm text-destructive">{errors.timezone}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferred_reminder_time">Preferred Reminder Time *</Label>
                  <Input
                    id="preferred_reminder_time"
                    type="time"
                    value={formData.preferred_reminder_time || ""}
                    onChange={(e) => updateField("preferred_reminder_time", e.target.value)}
                  />
                  {errors.preferred_reminder_time && <p className="text-sm text-destructive">{errors.preferred_reminder_time}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="calendar_provider">Calendar Provider</Label>
                  <Select
                    value={formData.calendar_provider || ""}
                    onValueChange={(value) => updateField("calendar_provider", value)}
                    disabled
                  >
                    <SelectTrigger id="calendar_provider">
                      <SelectValue placeholder="Coming soon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Google">Google Calendar (Coming soon)</SelectItem>
                      <SelectItem value="Apple">Apple Calendar (Coming soon)</SelectItem>
                      <SelectItem value="ICS export">ICS Export (Coming soon)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">Calendar integration coming soon</p>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Generate my nutrition plan
            </Button>
          </form>
        </CardContent>
      </Card>

      {plan && (
        <div id="results" className="mt-12 max-w-4xl mx-auto">
          <ResultsDisplay plan={plan} formData={formData as FormInput} />
        </div>
      )}
    </>
  );
}

function ResultsDisplay({ plan, formData }: { plan: DayPlan[]; formData: FormInput }) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Your Nutrition Plan</CardTitle>
          <CardDescription>Generated based on your inputs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Race:</strong> {formData.race_distance} ({RACE_DISTANCES[formData.race_distance].name})</p>
                <p><strong>Training:</strong> {formData.training_days_per_week} days/week, {formData.usual_training_volume} volume</p>
                <p><strong>Goal:</strong> {formData.main_goal}</p>
              </div>
              <div>
                <p><strong>Dietary:</strong> {formData.dietary_preference}</p>
                <p><strong>Meals:</strong> {formData.meals_per_day} per day</p>
                <p><strong>Cooking:</strong> {formData.cooking_time}</p>
              </div>
            </div>
          </div>

          {/* 7-Day Plan */}
          <div>
            <h3 className="text-lg font-semibold mb-3">7-Day Example Plan</h3>
            <div className="space-y-6">
              {plan.map((day) => (
                <Card key={day.day}>
                  <CardHeader>
                    <CardTitle className="text-lg">Day {day.day}</CardTitle>
                    <CardDescription>
                      {day.kcal} kcal • Carbs: {day.macros.carbs} • Protein: {day.macros.protein} • Fats: {day.macros.fats}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {day.meals.map((meal, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="font-medium capitalize text-sm text-muted-foreground min-w-[100px]">
                            {meal.type}:
                          </span>
                          <div className="flex-1">
                            <p className="font-medium">{meal.name}</p>
                            <p className="text-sm text-muted-foreground">{meal.description}</p>
                          </div>
                        </div>
                      ))}
                      {day.hydration_note && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-muted-foreground">
                            <strong>Hydration:</strong> {day.hydration_note}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Coming Soon Sections */}
          <div className="space-y-4 pt-6 border-t">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Calendar Export</CardTitle>
                <CardDescription>Coming soon</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {/* TODO: integrate with Google Calendar and create events per meal */}
                  Export your meal plan to your calendar. Integration with Google Calendar, Apple Calendar, and ICS export coming soon.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Daily Reminders</CardTitle>
                <CardDescription>Coming soon</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {/* TODO: morning notification job: send meals for today + recipes */}
                  Receive morning notifications with your meals for the day and recipe details.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Train the Gut</CardTitle>
                <CardDescription>Coming soon</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {/* TODO: training "gut adaptation" advice */}
                  Get personalized advice on training your gut for optimal race-day nutrition and hydration.
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

