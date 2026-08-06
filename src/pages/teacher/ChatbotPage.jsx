import AIChatbot from "../shared/AIChatbot";

export default function TeacherChatbot() {
  return (
    <div className="h-[calc(100vh-180px)]">
      <AIChatbot
        userName="Meena Adhikari"
        userRole="teacher"
        context="You help the teacher manage courses, grade assignments, review student applications, and get AI-powered teaching insights."
      />
    </div>
  );
}
