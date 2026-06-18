# InfyCode Frontend

InfyCode is a React + Vite learning platform frontend covering the public marketing site, course discovery, video learning, trainer workflows, and role-based student, trainer, and admin dashboards.

## Overview

- Responsive public website with courses, trainings, resources, FAQ, gallery, and launch event pages
- Separate dashboard flows for `student`, `trainer`, and `admin`
- Course catalog, course details, enrollments, and video-course flows
- Skill-testing and results flows for learners
- Trainer applications, counselling, and session-related UI
- Admin management areas for batches, students, trainers, courses, FAQs, and calendar features

## Stack

- React 19
- Vite 5
- React Router DOM 7
- Framer Motion
- Lucide React
- React Icons
- Recharts
- Monaco Editor

## Project Structure

```text
src/
  components/              Public sections and shared UI
  context/                 Shared React context providers
  pages/                   Dashboards, feature pages, internal pages, auth pages
  services/                API integration layer
  student-auth/            Student authentication flow
  trainer-auth/            Trainer authentication flow
  utils/                   Frontend helpers
```

## Main Areas

- Public pages:
  - Home
  - Courses
  - Trainings
  - Resources
  - FAQ
  - About
  - Contact
  - Gallery
  - Launch Event
- Student experience:
  - Authentication
  - Dashboard
  - Courses
  - Tests and results
  - Video learning
- Trainer experience:
  - Authentication
  - Dashboard
  - Batches
  - Counselling
  - Notifications and support flows
- Admin experience:
  - Authentication
  - Dashboard
  - Courses
  - Trainers
  - Students
  - Batches
  - FAQ moderation
  - Calendar and management flows

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env` file in the project root if needed:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Fallback behavior:

- Local development uses `http://localhost:5000` if `VITE_API_BASE_URL` is not set
- Non-local environments use `https://infycode-application.onrender.com`

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - generate the production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint

## Backend Integration

The frontend talks to the backend through `src/services/api.js`, which handles:

- unified login
- student, trainer, and admin auth helpers
- profile APIs
- course and syllabus APIs
- FAQ APIs
- counselling APIs
- calendar APIs
- dashboard APIs

If the backend is unavailable:

- API connection failures are normalized to cleaner frontend-safe errors
- course and FAQ surfaces show clear fallback states
- course refresh logic backs off instead of hammering the server

## UI/UX and Performance Improvements

This codebase now includes a large UI/UX hardening pass focused on desktop and mobile quality:

- premium responsive header with mobile drawer support
- improved hero slideshow treatment, stronger depth, swipe support, and better mobile sizing
- more stable “Where Do You Stand?” section behavior
- richer hero framing, darker premium background layering, and improved first-screen contrast on mobile
- smooth scroll-to-detail behavior when users choose a “Where Do You Stand?” path
- dashboard mobile sidebar improvements
- floating action controls that avoid overlapping the mobile drawer and use a more premium visual treatment
- homepage AI and WhatsApp actions kept visible on the hero with cleaner mobile placement
- chatbot mobile behavior upgraded toward a true bottom-sheet experience with backdrop and safer message wrapping
- mobile-safe back button behavior
- redesigned branded loading experience with a less boxy, more app-specific layout
- course and FAQ empty/offline states
- skeleton loading states for key course surfaces
- lazy-loaded course and testimonial imagery where appropriate
- more premium student, trainer, and admin auth screens with stronger visual hierarchy
- cleaner login, signup, and create-account CTA rows with better mobile spacing
- richer branded auth side panels, trust chips, and back-to-home affordances
- trainer and admin auth imagery corrected away from brittle local-only paths

## Deployment Notes

- Node engine is set to `22.x`
- Vercel configuration is present via `vercel.json`
- Render configuration is present via `render.yaml`
- Ensure `VITE_API_BASE_URL` points to the correct backend for the target environment

## Verification

Recommended production verification flow:

1. Run `npm run build`
2. Run `npm run preview`
3. Check the public homepage, courses pages, FAQ, and dashboard entry points on desktop and mobile widths
4. Confirm the backend is running if live data is expected

## Continuing Work

Best next improvements after this pass:

- final visual consistency sweep across remaining internal pages
- accessibility audit for navigation, modals, and keyboard flows
- image optimization for heavier assets
- route-by-route QA on mobile, tablet, and desktop
