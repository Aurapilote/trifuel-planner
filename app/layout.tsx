import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { OnboardingProvider } from "@/components/onboarding/onboarding-context";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TriFuel Planner - Personalized Nutrition for Your Triathlon",
  description: "Generate a personalized nutrition plan for your triathlon preparation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <OnboardingProvider>{children}</OnboardingProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

