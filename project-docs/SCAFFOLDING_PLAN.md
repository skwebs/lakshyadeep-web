# Development Scaffolding Plan: Lakshya Deep Sangeet & Chitrakala Prashikshan Kendra

## 1. Project Initialization
- **Command:** `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
- **Add-ons:**
    - `npm install lucide-react framer-motion clsx tailwind-merge`
    - `npx shadcn-ui@latest init` (Select 'Slate' or 'Stone' base for the Antique Cream theme).

## 2. Directory Structure (Nature-Aligned)
- `src/components/ui/` - Shadcn primitives.
- `src/components/sections/` - Hero, Departments, CTA, Map.
- `src/components/layout/` - Header (Cultural logo), Footer (Schedule).
- `src/app/` - (pages) Home, About, Departments, Academic, Contact.
- `src/lib/` - Validation schemas (Zod).

## 3. Deployment & Environment
- **Platform:** Vercel (Production & Preview).
- **Environment:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (For the embed).

## 4. Initial "Hello World" Benchmark
- Home page with Maroon/Gold header.
- Hero section with "14+ Years" messaging.
- Mobile-responsive navigation.
