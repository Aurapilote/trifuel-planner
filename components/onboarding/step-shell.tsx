"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepShellProps {
  title: string;
  description?: string;
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
  onBack?: () => void;
  onNext?: () => void;
  canGoNext?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function StepShell({
  title,
  description,
  currentStep,
  totalSteps,
  stepLabels,
  onBack,
  onNext,
  canGoNext = false,
  children,
  className,
}: StepShellProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && canGoNext && onNext) {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[720px]"
        onKeyDown={handleKeyDown}
      >
        <Card className={cn("w-full", className)}>
          <CardHeader>
            <div className="mb-4">
              <div className="mb-2 text-sm font-medium text-muted-foreground">
                Step {currentStep + 1} of {totalSteps}
              </div>
              <CardTitle className="text-2xl">{title}</CardTitle>
              {description && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {children}
            <div className="flex items-center justify-between pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                disabled={!onBack}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                type="button"
                onClick={onNext}
                disabled={!canGoNext}
                className="min-w-[100px]"
              >
                {currentStep === totalSteps - 1 ? "Review" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

