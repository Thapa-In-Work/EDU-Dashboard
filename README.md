# 🎓 EduSmart AI — EDU-Dashboard

> A full-stack, AI-powered Educational Platform & Learning Management System (LMS) with role-tailored dashboards for **Students**, **Teachers**, **Parents**, and **Admins**.

![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PHP](https://img.shields.io/badge/PHP_8-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

---

## 📌 Project Overview

**EduSmart AI** is a modern single-page web application built with a React frontend and a lightweight PHP/MySQL authentication backend. It simulates a complete educational ecosystem featuring role-specific views unified under a sleek, cohesive shell.

### 👥 Multi-Role Dashboards
- 🎓 **Student Dashboard:** Highly interactive learning hub complete with analytics, study utilities, and custom quizzes.
- 👨‍🏫 **Teacher Dashboard:** Course creation, student application approval/rejection, and assignment/grading lists.
- 👪 **Parent Dashboard:** Child progress monitoring, exam grade tracking, fee management, and GPA trend analysis.
- 🛡️ **Admin Dashboard:** System-wide user administration, course controls, platform revenue tracking, and analytics charts.

---

## ✨ Key Features

### 🤖 AI-Powered Capabilities
* **Predictive Analytics & Rule-Based Engine:** Tracks study progress, subject mastery, and predicts GPAs using a local dataset stored in `localStorage`.
* **Adaptive Recommendations:** Generates customized study advice based on specific weak topics and performance metrics.
* **Multi-Mode AI Chatbot:**
  * **Local Mode:** Context-aware canned answers capable of pulling live analytics (GPA, at-risk subjects).
  * **API Mode:** Integrates with [OpenRouter](https://openrouter.ai/) for real LLM dynamic responses using custom persona prompts per user role.
* **Dynamic Assessments:** Integrates with the free [OpenTriviaDB API](https://opentdb.com/) to fetch live trivia/quiz questions and update real-time user metrics.

### 🧰 Integrated Student Toolset
The **Student View** contains 13 dedicated sub-pages:
* 📊 **Dashboard & Analytics:** Progress metrics, GPA predictions, and weekly study hour charts.
* 📚 **Course Management & Notes:** Interactive course progression, markdown note-taking, and note highlighter tool.
* ⏱️ **Productivity Tools:** Built-in Pomodoro Timer, Study Music player, and interactive Calendar.
* 📜 **Certificates & Assessments:** Automated quiz evaluations and printable achievement badges.

---

## 🛠️ Tech Stack Summary

| Area | Technologies / Libraries |
| :--- | :--- |
| **Frontend Core** | React 19, Vite 8, React Router 7 |
| **Styling & Icons** | Tailwind CSS v4, Lucide React (`lucide-react`) |
| **Data Visualization**| Recharts |
| **Code Quality** | Oxlint |
| **Backend API** | PHP 8 (PDO), MySQL |
| **External APIs** | OpenTriviaDB (Quizzes), OpenRouter API (LLM Chat) |

---

## 📁 File Structure

```text
EDU-Dashboard/
├── index.html               # Vite HTML entry point
├── package.json             # Frontend dependencies & scripts
├── vite.config.js           # Vite server configuration & API proxy setup
├── .oxlintrc.json           # Linter configuration
├── backend/                 # PHP & MySQL Auth API
│   ├── config.php           # PDO connection & session bootstrap
│   ├── schema.sql           # Database schema & user table
│   └── login.php            # Session & authentication handlers
└── src/
    ├── main.jsx, App.jsx    # Application routing & startup logic
    ├── components/          # Reusable UI shells, background animations, & navigation
    ├── data/                # Initial seed datasets & recommendation engines
    └── pages/
        ├── shared/          # Global widgets (AI Chatbot, Role Switcher)
        ├── student/         # Student layout + 13 interactive feature pages
        ├── teacher/         # Teacher workspace & grading screens
        ├── parent/          # Parent overview & fee tracking
        └── admin/           # Platform user & course administration
