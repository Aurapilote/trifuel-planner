"use client";

import { cn } from "@/lib/utils";

interface StepperProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
}

export function Stepper({ currentStep, totalSteps, stepLabels }: StepperProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="w-full space-y-4">
      {/* Progress bar */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step labels */}
      <div className="flex justify-between text-xs text-muted-foreground">
        {stepLabels.map((label, index) => (
          <div
            key={index}
            className={cn(
              "flex flex-col items-center space-y-1",
              index <= currentStep && "text-primary font-medium"
            )}
          >
            <div
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                index <= currentStep ? "bg-primary" : "bg-muted"
              )}
            />
            <span className="hidden sm:inline">{label}</span>
          </div>
        ))}
      </div>

      {/* Step indicator text */}
      <div className="text-center text-sm font-medium text-muted-foreground">
        Step {currentStep + 1} of {totalSteps}
      </div>
    </div>
  );
}

