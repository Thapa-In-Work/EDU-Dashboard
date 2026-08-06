import AIChatbot from "../shared/AIChatbot";

export default function AdminChatbot() {
  return (
    <div className="h-[calc(100vh-180px)]">
      <AIChatbot
        userName="Suman KC"
        userRole="admin"
        context="You help the admin manage the platform — users, courses, analytics, and system settings."
      />
    </div>
  );
}
