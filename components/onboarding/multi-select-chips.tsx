"use client";

import { useState, KeyboardEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MultiSelectChipsProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  error?: string;
  id?: string;
}

export function MultiSelectChips({
  label,
  values,
  onChange,
  placeholder = "Type and press Enter...",
  error,
  id,
}: MultiSelectChipsProps) {
  const [inputValue, setInputValue] = useState("");

  const fieldId = id || `multiselect-${label.toLowerCase().replace(/\s+/g, "-")}`;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!values.includes(trimmed)) {
        onChange([...values, trimmed]);
      }
      setInputValue("");
    }
  };

  const removeValue = (valueToRemove: string) => {
    onChange(values.filter((v) => v !== valueToRemove));
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={fieldId}>{label}</Label>
      <div className="space-y-2">
        <Input
          id={fieldId}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={cn(error && "border-destructive")}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
        />
        {values.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {values.map((value) => (
              <Badge
                key={value}
                variant="secondary"
                className="gap-1 pl-2 pr-1"
              >
                {value}
                <button
                  type="button"
                  onClick={() => removeValue(value)}
                  className="ml-1 rounded-full hover:bg-secondary-foreground/20"
                  aria-label={`Remove ${value}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>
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

