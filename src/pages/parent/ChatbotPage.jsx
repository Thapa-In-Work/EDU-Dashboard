import AIChatbot from "../shared/AIChatbot";

export default function ParentChatbot() {
  return (
    <div className="h-[calc(100vh-180px)]">
      <AIChatbot
        userName="Hari Poudel"
        userRole="parent"
        context="You help the parent track their child's progress, understand grades, attendance, fees, and suggest ways to support learning at home."
      />
    </div>
  );
}
