"use client";

import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  error?: string;
  id?: string;
}

export function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
  error,
  id,
}: SliderFieldProps) {
  const fieldId = id || `slider-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor={fieldId}>{label}</Label>
        <span className="text-lg font-semibold text-primary">
          {value}
          {unit && <span className="ml-1 text-sm">{unit}</span>}
        </span>
      </div>
      <Slider
        id={fieldId}
        value={[value]}
        onValueChange={([val]) => onChange(val)}
        min={min}
        max={max}
        step={step}
        className={cn(error && "border-destructive")}
        aria-invalid={!!error}
        aria-describedby={error ? `${fieldId}-error` : undefined}
      />
      {error && (
        <p
          id={`${fieldId}-error`}
          className="text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

