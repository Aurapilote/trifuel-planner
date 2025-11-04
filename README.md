# TriFuel Planner

A Next.js application for generating personalized nutrition plans for triathlon preparation.

## Features

- **Landing Page**: Clean hero section with product name and CTA
- **Multi-Step Onboarding**: Typeform-like questionnaire with 4 steps:
  1. Personal Information (Sex, Age, Height, Weight with sliders)
  2. Competition Details (Race distance, date, training schedule)
  3. Nutrition Preferences (Dietary restrictions, allergies, meal preferences)
  4. Reminder Time (Daily notification preferences)
- **Review Screen**: Summary of all collected data before generating plan
- **Progress Tracking**: Visual progress bar and step indicators
- **Form Validation**: Zod schemas with inline error messages
- **State Persistence**: Auto-save to localStorage (survives page refresh)
- **Smooth Animations**: Framer Motion transitions between steps
- **Accessibility**: WCAG-friendly with keyboard navigation and ARIA labels

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **shadcn/ui** components
- **react-hook-form** + **zod** for form validation
- **framer-motion** for animations
- **date-fns** for date calculations

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
trifuel-planner/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Landing page
│   ├── onboarding/
│   │   └── page.tsx        # Multi-step onboarding wizard
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── slider.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   ├── alert.tsx
│   │   ├── toast.tsx
│   │   └── textarea.tsx
│   ├── onboarding/         # Onboarding-specific components
│   │   ├── onboarding-context.tsx  # State management with localStorage
│   │   ├── stepper.tsx      # Progress indicator
│   │   ├── step-shell.tsx   # Card wrapper with navigation
│   │   ├── number-field.tsx # Numeric input component
│   │   ├── slider-field.tsx # Slider with numeric readout
│   │   ├── select-field.tsx # Select dropdown
│   │   ├── multi-select-chips.tsx # Tag-based multi-select
│   │   ├── date-picker-field.tsx  # Date picker
│   │   └── time-field.tsx  # Time picker
│   └── nutrition-form.tsx  # Legacy form (kept for reference)
└── lib/
    ├── types.ts            # TypeScript type definitions
    ├── onboarding-schemas.ts  # Zod validation schemas
    ├── utils.ts            # Utility functions
    └── plan.ts             # Nutrition plan generation logic (future)
```

## Onboarding Flow

### Step 1: Personal Information
- Sex (Male/Female/Other)
- Age (15-90 years)
- Height (100-220 cm, slider)
- Current Weight (30-150 kg, slider with 0.5 kg increments)

### Step 2: Competition Details
- Race Distance (Sprint/Olympic/70.3/Full/Custom)
- Race Date (must be in the future)
- Training Days per Week (1-14)
- Weekly Training Volume per Discipline:
  - Swim (0-20 hours, 0.5 step)
  - Bike (0-20 hours, 0.5 step)
  - Run (0-20 hours, 0.5 step)
- Computed: Weeks until race (auto-calculated)

### Step 3: Nutrition Preferences
- Dietary Preference (None/Vegetarian/Vegan/Pescatarian/Other)
- Allergies (multi-select chips, press Enter to add)
- Disliked Foods (free text)
- Meals per Day (2-6)

### Step 4: Reminder Time
- Reminder Time (HH:MM format, 24-hour)

### Review Screen
- Summary of all collected data
- "Generate Nutrition Plan" button (stub - logs payload to console)

## Validation Rules

All forms use Zod schemas for validation:

- **Personal**: Age 15-90, Height 100-220 cm, Weight 30-150 kg
- **Competition**: Race date must be after today, Training days 1-14, Hours 0-20 with 0.5 increments
- **Nutrition**: Meals per day 2-6, Allergies deduplicated and trimmed
- **Reminder**: Time in HH:MM format (24-hour)

## State Management

- Uses React Context (`OnboardingProvider`) for global state
- Persists to `localStorage` automatically
- Safe to refresh page without losing progress
- Single source of truth for all form data

## Future Enhancements

The codebase is structured to easily add:

1. **Plan Generation Logic**: Update `lib/plan.ts` to generate actual nutrition plans
2. **Server Integration**: Add API routes in `app/api/` for server-side processing
3. **Database**: Store user data and generated plans
4. **Calendar Export**: Integrate with Google Calendar, Apple Calendar, ICS export
5. **Daily Reminders**: Notification system with meal plans and recipes
6. **Gut Training**: Personalized advice for gut adaptation

## Building for Production

```bash
npm run build
npm start
```

## Deployment on Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

## Adding Plan Generation Logic

To implement the actual nutrition plan generation:

1. Update `lib/plan.ts` with your plan generation algorithm
2. The payload structure is defined in `lib/types.ts` as `OnboardingPayload`
3. Access the payload in the review screen via `getPayload()` from the onboarding context
4. Call your plan generation function with the payload and display results

## License

MIT
