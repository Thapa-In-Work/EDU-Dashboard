# 🎓 EduSmart AI — EDU-Dashboard

EduSmart AI is a full-stack educational platform with a React/Vite frontend and a PHP/MySQL backend. It simulates an AI-powered learning management system where four user roles — **Student, Teacher, Parent, and Admin** — each get their own themed dashboard, all sharing a common visual shell.

![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PHP](https://img.shields.io/badge/PHP_8-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

---

## Tech Stack

| Area | Technologies / Libraries |
| :--- | :--- |
| **Frontend Core** | React 19, Vite 8, React Router 7 |
| **Styling & Icons** | Tailwind CSS v4, Lucide React (`lucide-react`) |
| **Data Visualization** | Recharts |
| **Code Quality** | Oxlint |
| **Backend API** | PHP 8 (PDO), MySQL |
| **External APIs** | Gemini API (Chat + Recommendations), OpenTriviaDB (Quizzes) |

---

## Project Overview

The app is a single-page app using `react-router-dom`. `src/App.jsx` maps public pages (`/`, `/login`, `/about`, `/contact`, `/pricing`, `/terms`, `/privacy`) plus four role dashboards: `/dashboard` (student), `/teacher`, `/parent`, and `/admin`.

**Shared UI shell** — `AppShell.jsx` is the backbone: a dark sidebar with icon nav, a mobile drawer, skeleton-loading on page switches, a brand header ("EduSmart AI"), and a logout button. A `RoleSwitcher` dropdown in the header lets you jump between the four roles instantly. A `FloatingChat` widget is mounted app-wide for quick access to the Gemini assistant, and a `NotificationBell` provides an in-app notifications dropdown.

**Student dashboard** (`src/pages/student/`) is the richest area with 13 sub-pages reached from the sidebar: Dashboard home, Courses, Assignments, Online Assessment, AI Chatbot, AI Recommendations, Predictive Analytics, Notes, Note Highlighter, Pomodoro Timer, Study Music, Calendar, and Certificates. The dashboard home shows stat cards (progress, predicted GPA, study hours, streak), course progress bars, a weekly study bar chart, and upcoming assessments.

**AI features:**

- `src/data/studentDataset.js` — a seed dataset of quiz attempts across six CS subjects, stored in `localStorage`, with analytics (predicted GPA, topic mastery, weak areas).
- `src/data/recommendations.js` — rule-based study recommendations from weak topics and mastery, used as a fallback.
- `AIChatbot.jsx` (shared) + `FloatingChat.jsx` — chat widgets powered by **Gemini** through a PHP backend proxy (`backend/chat.php`), with streaming responses and per-role personas.
- `RecommendationsPage.jsx` — **Gemini-generated** study recommendations via `backend/recommendations.php` (cached up to 24h), with automatic fallback to the rule-based engine.
- `AssessmentPage` pulls trivia questions from the free OpenTriviaDB API and records results into the analytics dataset.

**Other role dashboards** are self-contained mock CRUD apps with static seed data: Teacher (course management, student applications, assignment & grading lists), Parent (child progress, exam results, fees, GPA trend chart), Admin (user/course management, revenue & enrollment charts).

---

## Gemini Setup

1. Create the database and tables:

```bash
mysql -u root < backend/schema.sql
mysql -u root < backend/schema_ai.sql
```

2. Copy `backend/.env.example` to `backend/.env` and add your Gemini API key:

```env
GEMINI_API_KEY="your-key-here"
```

3. Serve the `backend/` folder with a PHP server so the Vite `/api` proxy can reach it:

```bash
php -S localhost:8000 -t backend/
```

`backend/chat.php` and `backend/recommendations.php` call the Gemini API server-side — your key never reaches the browser. Chat history and recommendation caching are stored in MySQL (`chat_messages`, `recommendation_cache`).

---

## Getting Started

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # run oxlint
```

---

## File Structure

```
EDU-Dashboard/
├─ index.html                 # Vite entry
├─ package.json               # deps: react, react-router, tailwind, recharts, lucide
├─ vite.config.js             # /api proxy → localhost:8000
├─ .oxlintrc.json             # lint config (npm run lint)
├─ public/                    # icons.svg, favicon.svg
├─ backend/                   # PHP + MySQL API
│  ├─ config.php              # .env loader, PDO connection, session, AI helpers
│  ├─ schema.sql              # edusmart DB, users table
│  ├─ schema_ai.sql           # chat_messages, recommendation_cache tables
│  ├─ chat.php                # Gemini chat (GET history / POST streaming)
│  ├─ recommendations.php     # Gemini recommendations (cached)
│  ├─ login.php / signup.php / logout.php / check_session.php
│  └─ .env.example            # Gemini API key template
└─ src/
   ├─ main.jsx, App.jsx       # router setup
   ├─ App.css, index.css
   ├─ components/             # AppShell, SiteShell, FloatingChat, NotificationBell, BackToTop
   ├─ lib/                    # geminiApi.js (chat/recs client helpers)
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