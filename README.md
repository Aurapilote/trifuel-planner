# TriFuel Planner

A Next.js application for generating personalized nutrition plans for triathlon preparation.

## Features

- Comprehensive form to collect athlete information
- Personalized 7-day nutrition plan generation
- Race distance calculations (XS, S, M, L, XL)
- Support for various dietary preferences
- Extension points for future features:
  - Calendar export (Google, Apple, ICS)
  - Daily reminders with recipes
  - Gut training advice

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **shadcn/ui** components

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
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── select.tsx
│   └── nutrition-form.tsx  # Main form component
└── lib/
    ├── types.ts            # TypeScript type definitions
    ├── utils.ts            # Utility functions
    └── plan.ts             # Nutrition plan generation logic
```

## Race Distance Mappings

- **XS (Super Sprint)**: 400m swim, 10km bike, 2.5km run
- **S (Sprint)**: 750m swim, 20km bike, 5km run
- **M (Olympic)**: 1500m swim, 40km bike, 10km run
- **L (Half)**: 1.9km swim, 90km bike, 21km run
- **XL (Full/Ironman)**: 3.8km swim, 180km bike, 42km run

## Future Enhancements

The codebase includes TODO comments for:
1. Google Calendar integration for meal events
2. Morning notification system with recipes
3. Gut adaptation training advice

## Build

```bash
npm run build
```

## License

MIT

