"use client";

import { Button } from "@/components/ui/button";
import { NutritionForm } from "@/components/nutrition-form";
import { ArrowDown } from "lucide-react";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("nutrition-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          TriFuel Planner
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Personalized nutrition for your triathlon build
        </p>
        <Button onClick={scrollToForm} size="lg" className="gap-2">
          Get Started
          <ArrowDown className="h-4 w-4" />
        </Button>
      </section>

      {/* Form Section */}
      <section id="nutrition-form" className="container mx-auto px-4 pb-20">
        <NutritionForm />
      </section>
    </div>
  );
}

