import AIChatbot from "../shared/AIChatbot";

export default function StudentChatbot() {
  return (
    <div className="h-[calc(100vh-180px)]">
      <AIChatbot
        userName="Rajesh Kumar"
        userRole="student"
        context="You are the AI tutor helping the student with their Computer Science courses, assignments, quizzes, and study recommendations."
      />
    </div>
  );
}
