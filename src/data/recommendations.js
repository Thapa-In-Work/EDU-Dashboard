import { getAnalyticsCached, RESOURCES } from "./studentDataset";

const TYPE_LABELS = {
  video: "Video",
  notes: "Notes",
  quiz: "Quiz",
  article: "Article",
};

export function getRecommendations(data) {
  const analytics = getAnalyticsCached(data);
  const recs = [];

  analytics.weakTopics.forEach((w) => {
    getResourcesForTopic(w.subject, w.topic).forEach((r, i) => {
      if (i >= 2) return;
      recs.push({
        ...r,
        typeLabel: TYPE_LABELS[r.type] || r.type,
        reason: `Weak area — ${Math.round(w.mastery)}% mastery`,
        priority: 0,
        subjectName: w.subject.name,
        subjectColor: w.subject.color,
      });
    });
  });

  analytics.subjects.forEach((s) => {
    s.topicMastery.forEach((t) => {
      if (t.mastery < 60 || t.mastery > 75) return;
      getResourcesForTopic(s, t.topic).forEach((r, i) => {
        if (i >= 1) return;
        recs.push({
          ...r,
          typeLabel: TYPE_LABELS[r.type] || r.type,
          reason: `Keep improving — ${Math.round(t.mastery)}% mastery`,
          priority: 1,
          subjectName: s.name,
          subjectColor: s.color,
        });
      });
    });
  });

  analytics.subjects.forEach((s) => {
    const exam = data.exams.find((e) => e.subjectId === s.id);
    if (!exam || s.predicted >= s.target) return;
    RESOURCES.filter((r) => r.subjectId === s.id && r.type === "quiz").slice(0, 1).forEach((r) => {
      recs.push({
        ...r,
        typeLabel: "Quiz",
        reason: `Practice before ${exam.name} (${exam.date.slice(5)})`,
        priority: 1,
        subjectName: s.name,
        subjectColor: s.color,
      });
    });
  });

  recs.sort((a, b) => a.priority - b.priority);
  return { recs, analytics };
}

function getResourcesForTopic(subject, topic) {
  return RESOURCES.filter((r) => r.subjectId === subject.id && r.topic === topic);
}

export function buildLearningPath(data) {
  const analytics = getAnalyticsCached(data);
  const ordered = [...analytics.subjects].sort((a, b) => (a.predicted ?? 50) - (b.predicted ?? 50));
  return ordered.map((s, i) => {
    const gap = s.target - (s.predicted ?? s.composite);
    const focus = s.topicMastery.reduce((min, t) => (t.mastery < min.mastery ? t : min), s.topicMastery[0]);
    const weeks = Math.max(1, Math.ceil(gap / 8));
    const quizRec = RESOURCES.find((r) => r.subjectId === s.id && r.type === "quiz");
    return {
      step: i + 1,
      subject: s,
      focusTopic: focus?.topic,
      gap,
      weeks,
      quizRec,
      summary: gap > 0
        ? `Raise ${s.name} from ${Math.round(s.predicted ?? s.composite)}% to ${s.target}% by mastering ${focus?.topic || s.topics[0]}.`
        : `Maintain ${s.name} — already above your ${s.target}% target.`,
    };
  });
}

export function weeklyPlan(data) {
  const analytics = getAnalyticsCached(data);
  return analytics.subjects
    .map((s) => ({
      subject: s,
      hours: Math.round((analytics.atRisk.some((r) => r.id === s.id) ? 3.5 : 2.5) * 10) / 10,
      sessions: analytics.atRisk.some((r) => r.id === s.id) ? 3 : 2,
    }))
    .sort((a, b) => b.hours - a.hours);
}
