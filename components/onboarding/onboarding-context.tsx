"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { OnboardingPayload } from "@/lib/types";
import {
  PersonalInfo,
  CompetitionDetails,
  NutritionPreferences,
  ReminderTime,
} from "@/lib/onboarding-schemas";

interface OnboardingContextType {
  // Step data
  personalInfo: Partial<PersonalInfo> | null;
  competitionDetails: Partial<CompetitionDetails> | null;
  nutritionPreferences: Partial<NutritionPreferences> | null;
  reminderTime: Partial<ReminderTime> | null;

  // Actions
  updatePersonalInfo: (data: Partial<PersonalInfo>) => void;
  updateCompetitionDetails: (data: Partial<CompetitionDetails>) => void;
  updateNutritionPreferences: (data: Partial<NutritionPreferences>) => void;
  updateReminderTime: (data: Partial<ReminderTime>) => void;
  clearAll: () => void;

  // Get final payload
  getPayload: () => OnboardingPayload | null;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

const STORAGE_KEY = "trifuel-onboarding-data";

export function OnboardingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [personalInfo, setPersonalInfo] = useState<Partial<PersonalInfo> | null>(null);
  const [competitionDetails, setCompetitionDetails] = useState<Partial<CompetitionDetails> | null>(null);
  const [nutritionPreferences, setNutritionPreferences] = useState<Partial<NutritionPreferences> | null>(null);
  const [reminderTime, setReminderTime] = useState<Partial<ReminderTime> | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const data = JSON.parse(stored);
          if (data.personalInfo) setPersonalInfo(data.personalInfo);
          if (data.competitionDetails) setCompetitionDetails(data.competitionDetails);
          if (data.nutritionPreferences) setNutritionPreferences(data.nutritionPreferences);
          if (data.reminderTime) setReminderTime(data.reminderTime);
        }
      } catch (e) {
        console.error("Failed to load onboarding data from localStorage", e);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const data = {
          personalInfo,
          competitionDetails,
          nutritionPreferences,
          reminderTime,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.error("Failed to save onboarding data to localStorage", e);
      }
    }
  }, [personalInfo, competitionDetails, nutritionPreferences, reminderTime]);

  const updatePersonalInfo = (data: Partial<PersonalInfo>) => {
    setPersonalInfo((prev) => ({ ...prev, ...data }));
  };

  const updateCompetitionDetails = (data: Partial<CompetitionDetails>) => {
    setCompetitionDetails((prev) => ({ ...prev, ...data }));
  };

  const updateNutritionPreferences = (data: Partial<NutritionPreferences>) => {
    setNutritionPreferences((prev) => ({ ...prev, ...data }));
  };

  const updateReminderTime = (data: Partial<ReminderTime>) => {
    setReminderTime((prev) => ({ ...prev, ...data }));
  };

  const clearAll = () => {
    setPersonalInfo(null);
    setCompetitionDetails(null);
    setNutritionPreferences(null);
    setReminderTime(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const getPayload = (): OnboardingPayload | null => {
    if (
      !personalInfo ||
      !competitionDetails ||
      !nutritionPreferences ||
      !reminderTime
    ) {
      return null;
    }

    // Validate all required fields are present
    if (
      !personalInfo.sex ||
      !personalInfo.age ||
      !personalInfo.heightCm ||
      !personalInfo.weightKg ||
      !competitionDetails.raceDistance ||
      !competitionDetails.raceDate ||
      !competitionDetails.trainingDaysPerWeek ||
      competitionDetails.swimHours === undefined ||
      competitionDetails.bikeHours === undefined ||
      competitionDetails.runHours === undefined ||
      !nutritionPreferences.dietaryPreference ||
      !nutritionPreferences.mealsPerDay ||
      !reminderTime.reminderTime
    ) {
      return null;
    }

    return {
      sex: personalInfo.sex,
      age: personalInfo.age,
      heightCm: personalInfo.heightCm,
      weightKg: personalInfo.weightKg,
      raceDistance: competitionDetails.raceDistance,
      raceDate: competitionDetails.raceDate,
      trainingDaysPerWeek: competitionDetails.trainingDaysPerWeek,
      swimHours: competitionDetails.swimHours,
      bikeHours: competitionDetails.bikeHours,
      runHours: competitionDetails.runHours,
      weeksUntilRace: competitionDetails.weeksUntilRace || 0,
      dietaryPreference: nutritionPreferences.dietaryPreference,
      allergies: nutritionPreferences.allergies || [],
      dislikedFoods: nutritionPreferences.dislikedFoods || "",
      mealsPerDay: nutritionPreferences.mealsPerDay,
      reminderTime: reminderTime.reminderTime,
    };
  };

  return (
    <OnboardingContext.Provider
      value={{
        personalInfo,
        competitionDetails,
        nutritionPreferences,
        reminderTime,
        updatePersonalInfo,
        updateCompetitionDetails,
        updateNutritionPreferences,
        updateReminderTime,
        clearAll,
        getPayload,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}

