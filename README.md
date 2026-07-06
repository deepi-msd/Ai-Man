# AIMan Knowledge Commons

Collect, validate, and improve human knowledge for AI — a full-stack prototype demonstrating the complete workflow of submitting real-world knowledge, scoring it, and routing it through human review.

## Project Overview

AI models don't know everything. They miss local context, recent events, and hands-on expertise that only comes from being on the ground. **AIMan Knowledge Commons** is a demonstration platform where contributors submit knowledge claims (field observations, AI corrections, expert knowledge, local knowledge, infrastructure issues, and creative ideas), the app calculates a transparent **Knowledge Value Score** using rule-based logic, and human reviewers approve, reject, or request more evidence before the knowledge is marked ready for AI use.

This is a frontend-only prototype: all data is persisted in the browser's Local Storage, with no backend or database required to run it.

## Features

- **Landing page** with hero section, feature cards, and clear calls to action
- **Submit Knowledge** form with validation, file upload (filename only), and instant scoring
- **My Dashboard** — search, filter, sort, and manage your own submissions
- **Reviewer Dashboard** — review queue with approve / reject / needs-more-evidence actions, live statistics, and CSS-only progress bars
- **Claim Detail page** — full submission view plus a reviewer scoring and feedback form
- Rule-based **Knowledge Value Score** engine (0–100) with derived status and suggested AI use
- **Dark mode** toggle (persisted)
- **Toast notifications**, confirmation dialogs, empty states, and loading states
- Fully responsive, accessible, keyboard-friendly UI
- Sample seed data on first run so the dashboards are never empty

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router DOM 6 |
| Styling | Tailwind CSS |
| Icons | React Icons (Feather set) |
| Persistence | Browser Local Storage |
| Language | JavaScript (JSX) |

## Folder Structure

```
src/
  components/     Reusable UI building blocks (Navbar, Footer, Sidebar,
                   ClaimCard, StatusBadge, ScoreBadge, KnowledgeForm,
                   ReviewerForm, DashboardStats, SearchBar, FilterPanel,
                   Modal, LoadingSpinner, EmptyState)
  pages/          Route-level views (Landing, SubmitClaim, UserDashboard,
                   ReviewerDashboard, ClaimDetail, NotFound)
  utils/          scoring.js (Knowledge Score engine), storage.js (Local
                   Storage access layer)
  hooks/          useToast.jsx (toast notification context),
                   useDarkMode.js (theme persistence)
  data/           sampleData.js (seed claims for first run)
  assets/         Static assets
  App.jsx         Route definitions and app shell
  main.jsx        React entry point
```

## Knowledge Score Logic

Every submission starts at a base score of **40** points:

| Signal | Points |
|---|---|
| Description longer than 100 characters | +15 |
| Evidence link provided | +15 |
| Location provided | +5 |
| Date provided | +5 |
| Consent given | +10 |
| Contributor name provided | +5 |

Score is capped at 100.

**Status rules:**
- Score ≥ 80 → `Needs Review`
- Score 60–79 → `Submitted`
- Score < 60 → `Needs More Evidence`

**Suggested AI use by category:**
- Field Observation / Infrastructure Issue → Knowledge Base
- AI Correction → Correction Feedback
- Expert Knowledge / Environment-Climate Observation → Model Training
- Creative Idea → AI Evaluation
- Local Knowledge → Knowledge Base
- Other → General Knowledge

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Building for Production

```bash
npm run build
npm run preview
```

## Deployment

This project deploys to **Vercel** with zero configuration changes:

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Vercel auto-detects the Vite framework preset (build command `npm run build`, output directory `dist`).
4. The included `vercel.json` adds a rewrite rule so client-side routes (like `/claim/:id`) work correctly on refresh.

## Screenshots

> _Add screenshots of the Landing page, Submit form, User Dashboard, Reviewer Dashboard, and Claim Detail page here once the app is running._

- `docs/screenshot-landing.png`
- `docs/screenshot-submit.png`
- `docs/screenshot-dashboard.png`
- `docs/screenshot-reviewer.png`
- `docs/screenshot-detail.png`

## Future Improvements

- Replace Local Storage with a real backend (Supabase or Firebase)
- Add authentication and per-user claim ownership
- Replace rule-based scoring with an AI-powered claim scoring model
- Image OCR for uploaded evidence
- Automated evidence link verification
- Maps integration for location-based claims
- Email/push notifications on review decisions
- Admin roles and permission tiers
- Analytics dashboard for submission trends over time

## Author

Built as a full-stack prototype demonstrating a human-in-the-loop knowledge collection pipeline for AI systems.
