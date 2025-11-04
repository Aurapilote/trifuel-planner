"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { differenceInDays } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { useOnboarding } from "@/components/onboarding/onboarding-context";
import { useToast } from "@/components/ui/toast";
import {
  personalInfoSchema,
  competitionDetailsSchema,
  nutritionPreferencesSchema,
  reminderTimeSchema,
} from "@/lib/onboarding-schemas";
import { StepShell } from "@/components/onboarding/step-shell";
import { Stepper } from "@/components/onboarding/stepper";
import { NumberField } from "@/components/onboarding/number-field";
import { SliderField } from "@/components/onboarding/slider-field";
import { SelectField } from "@/components/onboarding/select-field";
import { MultiSelectChips } from "@/components/onboarding/multi-select-chips";
import { DatePickerField } from "@/components/onboarding/date-picker-field";
import { TimeField } from "@/components/onboarding/time-field";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OnboardingPayload } from "@/lib/types";

const STEP_LABELS = [
  "Personal",
  "Competition",
  "Preferences",
  "Reminder",
  "Review",
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const {
    personalInfo,
    competitionDetails,
    nutritionPreferences,
    reminderTime,
    updatePersonalInfo,
    updateCompetitionDetails,
    updateNutritionPreferences,
    updateReminderTime,
    getPayload,
  } = useOnboarding();
  const { toast } = useToast();

  // Step 1: Personal Information
  const personalForm = useForm<z.infer<typeof personalInfoSchema>>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo as any || {},
    mode: "onChange",
  });

  // Step 2: Competition Details
  const competitionForm = useForm<z.infer<typeof competitionDetailsSchema>>({
    resolver: zodResolver(competitionDetailsSchema),
    defaultValues: competitionDetails as any || {},
    mode: "onChange",
  });

  // Step 3: Nutrition Preferences
  const nutritionForm = useForm<z.infer<typeof nutritionPreferencesSchema>>({
    resolver: zodResolver(nutritionPreferencesSchema),
    defaultValues: nutritionPreferences as any || {
      allergies: [],
      dislikedFoods: "",
    },
    mode: "onChange",
  });

  // Step 4: Reminder Time
  const reminderForm = useForm<z.infer<typeof reminderTimeSchema>>({
    resolver: zodResolver(reminderTimeSchema),
    defaultValues: reminderTime as any || {},
    mode: "onChange",
  });

  // Update forms when context data changes
  useEffect(() => {
    if (personalInfo) personalForm.reset(personalInfo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personalInfo]);

  useEffect(() => {
    if (competitionDetails) competitionForm.reset(competitionDetails);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [competitionDetails]);

  useEffect(() => {
    if (nutritionPreferences) nutritionForm.reset(nutritionPreferences);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nutritionPreferences]);

  useEffect(() => {
    if (reminderTime) reminderForm.reset(reminderTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reminderTime]);

  // Compute weeks until race
  const raceDate = competitionForm.watch("raceDate");
  useEffect(() => {
    if (raceDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const race = new Date(raceDate);
      race.setHours(0, 0, 0, 0);
      if (race > today) {
        const days = differenceInDays(race, today);
        const weeks = Math.ceil(days / 7);
        competitionForm.setValue("weeksUntilRace", weeks);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raceDate]);

  const handleNext = async () => {
    let isValid = false;

    if (currentStep === 0) {
      isValid = await personalForm.trigger();
      if (isValid) {
        const data = personalForm.getValues();
        updatePersonalInfo(data);
        setCurrentStep(1);
        toast({ title: "Personal information saved", duration: 2000 });
      }
    } else if (currentStep === 1) {
      isValid = await competitionForm.trigger();
      if (isValid) {
        const data = competitionForm.getValues();
        updateCompetitionDetails(data);
        setCurrentStep(2);
        toast({ title: "Competition details saved", duration: 2000 });
      }
    } else if (currentStep === 2) {
      isValid = await nutritionForm.trigger();
      if (isValid) {
        const data = nutritionForm.getValues();
        updateNutritionPreferences(data);
        setCurrentStep(3);
        toast({ title: "Nutrition preferences saved", duration: 2000 });
      }
    } else if (currentStep === 3) {
      isValid = await reminderForm.trigger();
      if (isValid) {
        const data = reminderForm.getValues();
        updateReminderTime(data);
        setCurrentStep(4);
        toast({ title: "Reminder time saved", duration: 2000 });
      }
    } else if (currentStep === 4) {
      // Review screen - handle generate plan
      handleGeneratePlan();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGeneratePlan = () => {
    const payload = getPayload();
    if (payload) {
      console.log("Onboarding Payload:", payload);
      toast({
        title: "Plan generation coming next",
        description: "Check the console for the payload data.",
        duration: 5000,
      });
    }
  };

  const canGoNext = () => {
    if (currentStep === 0) return personalForm.formState.isValid;
    if (currentStep === 1) return competitionForm.formState.isValid;
    if (currentStep === 2) return nutritionForm.formState.isValid;
    if (currentStep === 3) return reminderForm.formState.isValid;
    return true; // Review screen
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <SelectField
              label="Sex"
              value={personalForm.watch("sex") || ""}
              onChange={(val) => personalForm.setValue("sex", val as any)}
              options={[
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
                { value: "Other", label: "Other" },
              ]}
              error={personalForm.formState.errors.sex?.message}
            />
            <NumberField
              label="Age (years)"
              {...personalForm.register("age", { valueAsNumber: true })}
              min={15}
              max={90}
              error={personalForm.formState.errors.age?.message}
            />
            <SliderField
              label="Height"
              value={personalForm.watch("heightCm") || 170}
              onChange={(val) => personalForm.setValue("heightCm", val)}
              min={100}
              max={220}
              unit="cm"
              error={personalForm.formState.errors.heightCm?.message}
            />
            <SliderField
              label="Current Weight"
              value={personalForm.watch("weightKg") || 70}
              onChange={(val) => personalForm.setValue("weightKg", val)}
              min={30}
              max={150}
              step={0.5}
              unit="kg"
              error={personalForm.formState.errors.weightKg?.message}
            />
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <SelectField
              label="Race Distance"
              value={competitionForm.watch("raceDistance") || ""}
              onChange={(val) => competitionForm.setValue("raceDistance", val)}
              options={[
                { value: "Sprint", label: "Sprint" },
                { value: "Olympic", label: "Olympic" },
                { value: "70.3", label: "70.3" },
                { value: "Full", label: "Full" },
                { value: "Custom", label: "Custom" },
              ]}
              error={competitionForm.formState.errors.raceDistance?.message}
            />
            {competitionForm.watch("raceDistance") === "Custom" && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Custom Distance</label>
                <input
                  type="text"
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  placeholder="Enter custom distance"
                  onChange={(e) =>
                    competitionForm.setValue("raceDistance", e.target.value)
                  }
                />
              </div>
            )}
            <DatePickerField
              label="Race Date"
              value={competitionForm.watch("raceDate") || ""}
              onChange={(e) => competitionForm.setValue("raceDate", e.target.value)}
              error={competitionForm.formState.errors.raceDate?.message}
            />
            {competitionForm.watch("raceDate") &&
              competitionForm.watch("weeksUntilRace") !== undefined && (
                <div className="rounded-md bg-muted p-3 text-sm">
                  <strong>Weeks until race:</strong>{" "}
                  {competitionForm.watch("weeksUntilRace")} weeks
                </div>
              )}
            <NumberField
              label="Training Days per Week"
              {...competitionForm.register("trainingDaysPerWeek", {
                valueAsNumber: true,
              })}
              min={1}
              max={14}
              error={
                competitionForm.formState.errors.trainingDaysPerWeek?.message
              }
            />
            <div className="space-y-4">
              <h4 className="text-sm font-medium">Weekly Training Volume</h4>
              <SliderField
                label="Swim (hours)"
                value={competitionForm.watch("swimHours") || 0}
                onChange={(val) => competitionForm.setValue("swimHours", val)}
                min={0}
                max={20}
                step={0.5}
                unit="h"
                error={competitionForm.formState.errors.swimHours?.message}
              />
              <SliderField
                label="Bike (hours)"
                value={competitionForm.watch("bikeHours") || 0}
                onChange={(val) => competitionForm.setValue("bikeHours", val)}
                min={0}
                max={20}
                step={0.5}
                unit="h"
                error={competitionForm.formState.errors.bikeHours?.message}
              />
              <SliderField
                label="Run (hours)"
                value={competitionForm.watch("runHours") || 0}
                onChange={(val) => competitionForm.setValue("runHours", val)}
                min={0}
                max={20}
                step={0.5}
                unit="h"
                error={competitionForm.formState.errors.runHours?.message}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <SelectField
              label="Dietary Preference"
              value={nutritionForm.watch("dietaryPreference") || ""}
              onChange={(val) =>
                nutritionForm.setValue("dietaryPreference", val as any)
              }
              options={[
                { value: "None", label: "None" },
                { value: "Vegetarian", label: "Vegetarian" },
                { value: "Vegan", label: "Vegan" },
                { value: "Pescatarian", label: "Pescatarian" },
                { value: "Other", label: "Other" },
              ]}
              error={
                nutritionForm.formState.errors.dietaryPreference?.message
              }
            />
            <MultiSelectChips
              label="Allergies"
              values={nutritionForm.watch("allergies") || []}
              onChange={(vals) => nutritionForm.setValue("allergies", vals)}
              error={nutritionForm.formState.errors.allergies?.message}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium">Disliked Foods</label>
              <Textarea
                value={nutritionForm.watch("dislikedFoods") || ""}
                onChange={(e) => nutritionForm.setValue("dislikedFoods", e.target.value)}
                placeholder="Enter foods you'd prefer to avoid..."
                rows={3}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                  }
                }}
              />
            </div>
            <NumberField
              label="Meals per Day"
              {...nutritionForm.register("mealsPerDay", {
                valueAsNumber: true,
              })}
              min={2}
              max={6}
              error={nutritionForm.formState.errors.mealsPerDay?.message}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <TimeField
              label="Reminder Time"
              value={reminderForm.watch("reminderTime") || ""}
              onChange={(e) => reminderForm.setValue("reminderTime", e.target.value)}
              error={reminderForm.formState.errors.reminderTime?.message}
            />
            <p className="text-sm text-muted-foreground">
              You&apos;ll receive daily reminders at this time with your meal plan
              for the day.
            </p>
          </div>
        );

      case 4:
        const payload = getPayload();
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Review Your Information</h3>
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>
                      <strong>Sex:</strong> {payload?.sex}
                    </p>
                    <p>
                      <strong>Age:</strong> {payload?.age} years
                    </p>
                    <p>
                      <strong>Height:</strong> {payload?.heightCm} cm
                    </p>
                    <p>
                      <strong>Weight:</strong> {payload?.weightKg} kg
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Competition Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>
                      <strong>Race Distance:</strong> {payload?.raceDistance}
                    </p>
                    <p>
                      <strong>Race Date:</strong>{" "}
                      {payload?.raceDate &&
                        new Date(payload.raceDate).toLocaleDateString()}
                    </p>
                    <p>
                      <strong>Weeks Until Race:</strong> {payload?.weeksUntilRace}
                    </p>
                    <p>
                      <strong>Training Days per Week:</strong>{" "}
                      {payload?.trainingDaysPerWeek}
                    </p>
                    <p>
                      <strong>Weekly Training:</strong> Swim {payload?.swimHours}h,
                      Bike {payload?.bikeHours}h, Run {payload?.runHours}h
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Nutrition Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>
                      <strong>Dietary Preference:</strong>{" "}
                      {payload?.dietaryPreference}
                    </p>
                    <p>
                      <strong>Allergies:</strong>{" "}
                      {payload?.allergies.length
                        ? payload.allergies.join(", ")
                        : "None"}
                    </p>
                    <p>
                      <strong>Disliked Foods:</strong>{" "}
                      {payload?.dislikedFoods || "None"}
                    </p>
                    <p>
                      <strong>Meals per Day:</strong> {payload?.mealsPerDay}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Reminder Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p>
                      <strong>Reminder Time:</strong> {payload?.reminderTime}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <Separator />
            <Button
              onClick={handleGeneratePlan}
              className="w-full"
              size="lg"
              disabled={!payload}
            >
              Generate Nutrition Plan
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto py-8">
        <Stepper
          currentStep={currentStep}
          totalSteps={STEP_LABELS.length}
          stepLabels={STEP_LABELS}
        />
      </div>
      <AnimatePresence mode="wait">
        <StepShell
          key={currentStep}
          title={
            currentStep === 0
              ? "Personal Information"
              : currentStep === 1
              ? "Competition Details"
              : currentStep === 2
              ? "Nutrition Preferences"
              : currentStep === 3
              ? "Reminder Time"
              : "Review"
          }
          description={
            currentStep === 0
              ? "Tell us about yourself"
              : currentStep === 1
              ? "Details about your upcoming race"
              : currentStep === 2
              ? "Your dietary preferences and restrictions"
              : currentStep === 3
              ? "When would you like to receive daily reminders?"
              : "Review all your information before generating your plan"
          }
          currentStep={currentStep}
          totalSteps={STEP_LABELS.length}
          stepLabels={STEP_LABELS}
          onBack={currentStep > 0 ? handleBack : undefined}
          onNext={handleNext}
          canGoNext={canGoNext()}
        >
          {renderStep()}
        </StepShell>
      </AnimatePresence>
    </div>
  );
}

