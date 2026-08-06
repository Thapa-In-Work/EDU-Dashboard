# EduSmart AI — EDU-Dashboard

EduSmart AI is a full-stack educational platform with a React/Vite frontend and a PHP/MySQL backend. It simulates an AI-powered learning management system where four user roles — **Student, Teacher, Parent, and Admin** — each get their own themed dashboard, all sharing a common visual shell.

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS 4, React Router 7, Recharts, lucide-react
- **Linting:** Oxlint
- **Backend:** PHP 8 + PDO/MySQL
- **Data:** localStorage-persisted seed dataset + OpenTriviaDB API for quizzes

## Project Overview

The app is a single-page app using `react-router-dom`. `src/App.jsx` maps public pages (`/`, `/login`, `/about`, `/contact`, `/pricing`, `/terms`, `/privacy`) plus four role dashboards: `/dashboard` (student), `/teacher`, `/parent`, and `/admin`.

**Shared UI shell** — `AppShell.jsx` is the backbone: a dark sidebar with icon nav, a mobile drawer, skeleton-loading on page switches, a brand header ("EduSmart AI"), and a logout button. A `RoleSwitcher` dropdown in the header lets you jump between the four roles instantly. Decorative components (`Particles`, `ScrollProgress`, `BackToTop`, `SiteShell`) style the public marketing pages, using Tailwind CSS v4 and lucide-react icons.

**Student dashboard** (`src/pages/student/`) is the richest area with 13 sub-pages reached from the sidebar: Dashboard home, Courses, Assignments, Online Assessment, AI Chatbot, AI Recommendations, Predictive Analytics, Notes, Note Highlighter, Pomodoro Timer, Study Music, Calendar, and Certificates. The dashboard home shows stat cards (progress, predicted GPA, study hours, streak), course progress bars, a weekly study bar chart, and upcoming assessments.

**AI features** are largely rule-based over a local dataset:

- `src/data/studentDataset.js` — a seed dataset of quiz attempts across six CS subjects (CS201–CS401), stored in `localStorage`, with analytics (predicted GPA, topic mastery, weak areas) and functions to record quiz attempts/study sessions.
- `src/data/recommendations.js` — generates study recommendations from weak topics and mastery.
- `AIChatbot.jsx` (shared) — a chat widget with two modes: a **local mode** with canned responses plus analytics-aware answers (predicted GPA, at-risk subjects), and an **API mode** that calls OpenRouter (user supplies a key stored in `localStorage`) for real LLM responses. Each role gets a different assistant persona.
- `AssessmentPage` pulls trivia questions from the free OpenTriviaDB API and records results into the analytics dataset.

**Other role dashboards** are self-contained mock CRUD apps with static seed data:

- **Teacher**: course management, student applications (approve/reject), assignment & grading lists, plus its own chatbot.
- **Parent**: track a child's progress, exam results, fees, GPA trend line chart.
- **Admin**: user management (add/edit/delete, role & status), course management, revenue/enrollment charts, and an admin chatbot.

**Backend** — `backend/` contains a minimal authentication API: `config.php` (PDO connection + session), `schema.sql` (a `users` table), and `login.php` / `signup.php` / `logout.php` / `check_session.php`. Credentials are hashed with `password_hash`/`password_verify`. Vite proxies `/api` to `localhost:8000` in dev. Note: the frontend is currently demo-driven with mock data — the PHP auth endpoints aren't wired into the login UI yet.

## Getting Started

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # run oxlint
```

### Backend setup

1. Create the database and tables:

```bash
mysql -u root < backend/schema.sql
```

2. Serve the `backend/` folder with a PHP server (e.g. `php -S localhost:8000 -t backend/`) so the Vite `/api` proxy can reach it.

## File Structure

```
EDU-Dashboard/
├─ index.html                 # Vite entry
├─ package.json               # deps: react, react-router, tailwind, recharts, lucide
├─ vite.config.js             # /api proxy → localhost:8000
├─ .oxlintrc.json             # lint config (npm run lint)
├─ public/                    # icons.svg, favicon.svg
├─ backend/                   # PHP + MySQL auth API
│  ├─ config.php              # PDO connection + session bootstrap
│  ├─ schema.sql              # edusmart DB, users table
│  ├─ login.php / signup.php / logout.php / check_session.php
└─ src/
   ├─ main.jsx, App.jsx       # router setup
   ├─ App.css, index.css
   ├─ components/             # AppShell, SiteShell, Particles, ScrollProgress, BackToTop
   ├─ data/                   # studentDataset.js, recommendations.js
   └─ pages/
      ├─ LandingPage, AuthPage, AboutPage, ContactPage,
      │  PricingPage, TermsPage, PrivacyPage
      ├─ shared/              # AIChatbot.jsx, RoleSwitcher.jsx
      ├─ student/             # Layout + 13 pages (Dashboard, Courses, Quiz,
      │                       #  Chatbot, Recommendations, Predictions, Notes,
      │                       #  Highlighter, Pomodoro, Music, Calendar, Certificates)
      ├─ teacher/  ├─ parent/ ├─ admin/   # role dashboards + per-role ChatbotPage
```
Stack summary: React 19, Vite 8, Tailwind CSS 4, React Router 7, Recharts, lucide-react, Oxlint; PHP 8 + PDO/MySQL backend.
