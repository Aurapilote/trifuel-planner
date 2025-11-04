"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900 md:text-6xl">
          TriFuel Planner
        </h1>
        <p className="mb-8 text-xl text-gray-600 md:text-2xl">
          Personalized nutrition for your next triathlon competition
        </p>
        <Link href="/onboarding">
          <Button size="lg" className="gap-2">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  );
}
