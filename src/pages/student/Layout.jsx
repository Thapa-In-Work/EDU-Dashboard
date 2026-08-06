import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, ClipboardList, FileCheck2, Bot, Sparkles,
  StickyNote, Highlighter, Timer, Music2, Calendar, Award,
  Bell, Search, Flame, Brain
} from "lucide-react";
import DashboardHome from "./DashboardHome";
import CoursesPage from "./CoursesPage";
import AssignmentsPage from "./AssignmentsPage";
import AssessmentPage from "./AssessmentPage";
import ChatbotPage from "./ChatbotPage";
import RecommendationsPage from "./RecommendationsPage";
import PredictionsPage from "./PredictionsPage";
import NotesPage from "./NotesPage";
import HighlighterPage from "./HighlighterPage";
import TimerPage from "./TimerPage";
import MusicPage from "./MusicPage";
import CalendarPage from "./CalendarPage";
import CertificatesPage from "./CertificatesPage";
import RoleSwitcher from "../shared/RoleSwitcher";
import AppShell from "../../components/AppShell";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" },
  { icon: BookOpen, label: "My Courses", page: "courses" },
  { icon: ClipboardList, label: "Assignments", page: "assignments" },
  { icon: FileCheck2, label: "Online Assessment", page: "assessment" },
  { icon: Bot, label: "AI Chatbot", page: "chatbot" },
  { icon: Sparkles, label: "AI Recommendations", page: "recommendations" },
  { icon: Brain, label: "Predictive Analytics", page: "predictions" },
  { icon: StickyNote, label: "Notes", page: "notes" },
  { icon: Highlighter, label: "Note Highlighter", page: "highlighter" },
  { icon: Timer, label: "Pomodoro Timer", page: "timer" },
  { icon: Music2, label: "Study Music", page: "music" },
  { icon: Calendar, label: "Calendar", page: "calendar" },
  { icon: Award, label: "Certificates", page: "certificates" },
];

const PAGES = {
  dashboard: DashboardHome,
  courses: CoursesPage,
  assignments: AssignmentsPage,
  assessment: AssessmentPage,
  chatbot: ChatbotPage,
  recommendations: RecommendationsPage,
  predictions: PredictionsPage,
  notes: NotesPage,
  highlighter: HighlighterPage,
  timer: TimerPage,
  music: MusicPage,
  calendar: CalendarPage,
  certificates: CertificatesPage,
};

const streakWidget = (
  <div className="m-3 mb-4 p-3 rounded-2xl bg-linear-to-br from-orange-500/20 to-rose-500/10 border border-white/5">
    <p className="text-xs text-orange-300 font-semibold flex items-center gap-1"><Flame size={12} /> Learning Streak</p>
    <p className="text-white text-xl font-bold mt-1">12 Days</p>
    <div className="h-1.5 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
      <div className="h-full w-3/4 bg-orange-400 rounded-full" />
    </div>
  </div>
);

export default function StudentLayout() {
  const navigate = useNavigate();
  const [active, setActive] = useState("dashboard");

  const PageComponent = PAGES[active] || DashboardHome;

  const header = (
    <>
      <div className="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-2 w-56 lg:w-64">
        <Search size={14} className="text-slate-400" />
        <input placeholder="Search courses, quizzes, notes..." className="text-xs outline-none bg-transparent w-full" />
      </div>
      <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-violet-200 transition">
        <Bell size={15} className="text-slate-500" />
        <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">3</span>
      </button>
      <RoleSwitcher currentRole="student" />
    </>
  );

  return (
    <AppShell
      navItems={NAV_ITEMS}
      active={active}
      onSelect={setActive}
      header={header}
      title="My Learning Dashboard"
      subtitle="Smart Learning, Better Future"
      bottomWidget={streakWidget}
      onLogout={() => navigate("/")}
      brandTag="Learn · Assess · Grow"
    >
      <PageComponent onNavigate={setActive} />
    </AppShell>
  );
}
