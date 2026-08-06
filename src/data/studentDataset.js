const DATA_KEY = "edusmart_student_data";
const QUIZ_HISTORY_KEY = "edusmart_quiz_history";
const MIGRATED_KEY = "edusmart_migrated_attempts";
const ANALYTICS_CACHE_KEY = "edusmart_analytics_cache";

export const SUBJECTS = [
  { id: "cs201", code: "CS201", name: "Data Structures & Algorithms", color: "sky", difficulty: "hard", target: 80, topics: ["Arrays & Strings", "Linked Lists", "Trees", "Graphs", "Sorting"] },
  { id: "cs301", code: "CS301", name: "Database Management System", color: "violet", difficulty: "medium", target: 85, topics: ["ER Diagrams", "Normalization", "SQL Queries", "Indexing"] },
  { id: "cs302", code: "CS302", name: "Operating Systems", color: "amber", difficulty: "medium", target: 75, topics: ["Process Scheduling", "Memory Management", "Deadlocks", "File Systems"] },
  { id: "cs303", code: "CS303", name: "Computer Networks", color: "cyan", difficulty: "medium", target: 75, topics: ["OSI Model", "TCP/IP", "Routing", "Network Security"] },
  { id: "cs401", code: "CS401", name: "Artificial Intelligence", color: "emerald", difficulty: "hard", target: 80, topics: ["Search Algorithms", "Knowledge Representation", "Machine Learning", "Neural Networks"] },
  { id: "cs202", code: "CS202", name: "Discrete Mathematics", color: "violet", difficulty: "medium", target: 85, topics: ["Logic & Proofs", "Sets & Relations", "Graph Theory", "Combinatorics"] },
];

const SEED = {
  attempts: [
    { id: "s1", subjectId: "cs201", topic: "Arrays & Strings", date: "2026-07-08", score: 62, difficulty: "medium" },
    { id: "s2", subjectId: "cs201", topic: "Linked Lists", date: "2026-07-16", score: 70, difficulty: "medium" },
    { id: "s3", subjectId: "cs201", topic: "Trees", date: "2026-07-25", score: 74, difficulty: "hard" },
    { id: "s4", subjectId: "cs201", topic: "Graphs", date: "2026-08-02", score: 80, difficulty: "hard" },
    { id: "s5", subjectId: "cs301", topic: "ER Diagrams", date: "2026-07-09", score: 55, difficulty: "easy" },
    { id: "s6", subjectId: "cs301", topic: "Normalization", date: "2026-07-15", score: 68, difficulty: "medium" },
    { id: "s7", subjectId: "cs301", topic: "SQL Queries", date: "2026-07-24", score: 78, difficulty: "medium" },
    { id: "s8", subjectId: "cs301", topic: "Indexing", date: "2026-08-03", score: 88, difficulty: "hard" },
    { id: "s9", subjectId: "cs302", topic: "Process Scheduling", date: "2026-07-10", score: 72, difficulty: "easy" },
    { id: "s10", subjectId: "cs302", topic: "Memory Management", date: "2026-07-18", score: 68, difficulty: "medium" },
    { id: "s11", subjectId: "cs302", topic: "Deadlocks", date: "2026-07-28", score: 60, difficulty: "medium" },
    { id: "s12", subjectId: "cs302", topic: "File Systems", date: "2026-08-04", score: 55, difficulty: "hard" },
    { id: "s13", subjectId: "cs303", topic: "OSI Model", date: "2026-07-11", score: 70, difficulty: "easy" },
    { id: "s14", subjectId: "cs303", topic: "TCP/IP", date: "2026-07-20", score: 72, difficulty: "medium" },
    { id: "s15", subjectId: "cs303", topic: "Routing", date: "2026-07-29", score: 66, difficulty: "medium" },
    { id: "s16", subjectId: "cs303", topic: "Network Security", date: "2026-08-04", score: 70, difficulty: "hard" },
    { id: "s17", subjectId: "cs401", topic: "Search Algorithms", date: "2026-07-12", score: 60, difficulty: "medium" },
    { id: "s18", subjectId: "cs401", topic: "Knowledge Representation", date: "2026-07-21", score: 65, difficulty: "medium" },
    { id: "s19", subjectId: "cs401", topic: "Machine Learning", date: "2026-07-30", score: 75, difficulty: "hard" },
    { id: "s20", subjectId: "cs401", topic: "Neural Networks", date: "2026-08-04", score: 82, difficulty: "hard" },
    { id: "s21", subjectId: "cs202", topic: "Logic & Proofs", date: "2026-07-13", score: 78, difficulty: "medium" },
    { id: "s22", subjectId: "cs202", topic: "Sets & Relations", date: "2026-07-22", score: 80, difficulty: "medium" },
    { id: "s23", subjectId: "cs202", topic: "Graph Theory", date: "2026-07-31", score: 85, difficulty: "hard" },
    { id: "s24", subjectId: "cs202", topic: "Combinatorics", date: "2026-08-04", score: 90, difficulty: "hard" },
  ],
  topicScores: [
    { subjectId: "cs201", topic: "Arrays & Strings", score: 62 },
    { subjectId: "cs201", topic: "Linked Lists", score: 70 },
    { subjectId: "cs201", topic: "Trees", score: 74 },
    { subjectId: "cs201", topic: "Graphs", score: 80 },
    { subjectId: "cs201", topic: "Sorting", score: 55 },
    { subjectId: "cs301", topic: "ER Diagrams", score: 55 },
    { subjectId: "cs301", topic: "Normalization", score: 68 },
    { subjectId: "cs301", topic: "SQL Queries", score: 78 },
    { subjectId: "cs301", topic: "Indexing", score: 88 },
    { subjectId: "cs302", topic: "Process Scheduling", score: 72 },
    { subjectId: "cs302", topic: "Memory Management", score: 68 },
    { subjectId: "cs302", topic: "Deadlocks", score: 60 },
    { subjectId: "cs302", topic: "File Systems", score: 55 },
    { subjectId: "cs303", topic: "OSI Model", score: 70 },
    { subjectId: "cs303", topic: "TCP/IP", score: 72 },
    { subjectId: "cs303", topic: "Routing", score: 66 },
    { subjectId: "cs303", topic: "Network Security", score: 70 },
    { subjectId: "cs401", topic: "Search Algorithms", score: 60 },
    { subjectId: "cs401", topic: "Knowledge Representation", score: 65 },
    { subjectId: "cs401", topic: "Machine Learning", score: 75 },
    { subjectId: "cs401", topic: "Neural Networks", score: 82 },
    { subjectId: "cs202", topic: "Logic & Proofs", score: 78 },
    { subjectId: "cs202", topic: "Sets & Relations", score: 80 },
    { subjectId: "cs202", topic: "Graph Theory", score: 85 },
    { subjectId: "cs202", topic: "Combinatorics", score: 90 },
  ],
  sessions: [
    { subjectId: "cs201", date: "2026-07-12", hours: 2 },
    { subjectId: "cs201", date: "2026-07-19", hours: 2.5 },
    { subjectId: "cs201", date: "2026-07-26", hours: 3 },
    { subjectId: "cs201", date: "2026-08-02", hours: 3.5 },
    { subjectId: "cs301", date: "2026-07-13", hours: 2 },
    { subjectId: "cs301", date: "2026-07-20", hours: 2.5 },
    { subjectId: "cs301", date: "2026-07-27", hours: 3 },
    { subjectId: "cs301", date: "2026-08-03", hours: 3 },
    { subjectId: "cs302", date: "2026-07-14", hours: 1.5 },
    { subjectId: "cs302", date: "2026-07-21", hours: 1.5 },
    { subjectId: "cs302", date: "2026-07-28", hours: 1 },
    { subjectId: "cs302", date: "2026-08-04", hours: 1.5 },
    { subjectId: "cs303", date: "2026-07-15", hours: 1.5 },
    { subjectId: "cs303", date: "2026-07-22", hours: 2 },
    { subjectId: "cs303", date: "2026-07-29", hours: 1.5 },
    { subjectId: "cs401", date: "2026-07-16", hours: 2 },
    { subjectId: "cs401", date: "2026-07-23", hours: 2.5 },
    { subjectId: "cs401", date: "2026-07-30", hours: 3 },
    { subjectId: "cs202", date: "2026-07-17", hours: 2 },
    { subjectId: "cs202", date: "2026-07-24", hours: 2 },
    { subjectId: "cs202", date: "2026-07-31", hours: 2.5 },
  ],
  assignments: [
    { id: "a1", subjectId: "cs301", name: "DBMS Assignment 3", score: 92 },
    { id: "a2", subjectId: "cs201", name: "Data Structures HW", score: 88 },
    { id: "a3", subjectId: "cs302", name: "OS Lab Report", score: 70 },
    { id: "a4", subjectId: "cs303", name: "Network Topology Project", score: 74 },
    { id: "a5", subjectId: "cs401", name: "AI Mini Project", score: 85 },
  ],
  exams: [
    { subjectId: "cs201", name: "Data Structures Quiz", date: "2026-08-05" },
    { subjectId: "cs301", name: "DBMS Mid-Term", date: "2026-08-09" },
    { subjectId: "cs302", name: "Operating Systems Test", date: "2026-08-12" },
    { subjectId: "cs401", name: "AI Assignment", date: "2026-08-15" },
    { subjectId: "cs303", name: "Network Project Submission", date: "2026-08-20" },
  ],
};

const RESOURCES = [
  { id: "r1", subjectId: "cs201", topic: "Arrays & Strings", type: "video", title: "Two Pointers & Sliding Window Patterns", duration: "24 min" },
  { id: "r2", subjectId: "cs201", topic: "Linked Lists", type: "notes", title: "Linked Lists — Singly, Doubly & Circular", duration: "PDF" },
  { id: "r3", subjectId: "cs201", topic: "Trees", type: "video", title: "Binary Trees, BSTs & Tree Traversals", duration: "32 min" },
  { id: "r4", subjectId: "cs201", topic: "Graphs", type: "video", title: "Graph Traversal — BFS & DFS Deep Dive", duration: "28 min" },
  { id: "r5", subjectId: "cs201", topic: "Sorting", type: "quiz", title: "Sorting Algorithms Practice Set", duration: "20 questions" },
  { id: "r6", subjectId: "cs301", topic: "Normalization", type: "notes", title: "Normalization — 1NF to BCNF with Examples", duration: "PDF" },
  { id: "r7", subjectId: "cs301", topic: "ER Diagrams", type: "video", title: "Designing ER Diagrams Step by Step", duration: "18 min" },
  { id: "r8", subjectId: "cs301", topic: "SQL Queries", type: "quiz", title: "SQL Query Mastery Practice", duration: "25 questions" },
  { id: "r9", subjectId: "cs301", topic: "Indexing", type: "video", title: "B+ Trees & Indexing in DBMS", duration: "26 min" },
  { id: "r10", subjectId: "cs302", topic: "Process Scheduling", type: "video", title: "CPU Scheduling — FCFS, SJF, RR, Priority", duration: "22 min" },
  { id: "r11", subjectId: "cs302", topic: "Memory Management", type: "notes", title: "Paging, Segmentation & Virtual Memory", duration: "PDF" },
  { id: "r12", subjectId: "cs302", topic: "Deadlocks", type: "quiz", title: "Deadlock Detection & Avoidance Quiz", duration: "15 questions" },
  { id: "r13", subjectId: "cs302", topic: "File Systems", type: "video", title: "File Systems & Disk Scheduling", duration: "19 min" },
  { id: "r14", subjectId: "cs303", topic: "OSI Model", type: "notes", title: "OSI & TCP/IP Model Cheat Sheet", duration: "PDF" },
  { id: "r15", subjectId: "cs303", topic: "TCP/IP", type: "video", title: "TCP vs UDP — Connection & Reliability", duration: "21 min" },
  { id: "r16", subjectId: "cs303", topic: "Routing", type: "quiz", title: "Routing Algorithms Practice (Dijkstra, RIP)", duration: "18 questions" },
  { id: "r17", subjectId: "cs303", topic: "Network Security", type: "video", title: "Cryptography & Network Security Basics", duration: "30 min" },
  { id: "r18", subjectId: "cs401", topic: "Search Algorithms", type: "video", title: "Informed & Uninformed Search in AI", duration: "27 min" },
  { id: "r19", subjectId: "cs401", topic: "Knowledge Representation", type: "notes", title: "Knowledge Representation — Logic & Frames", duration: "PDF" },
  { id: "r20", subjectId: "cs401", topic: "Machine Learning", type: "video", title: "Supervised vs Unsupervised Learning", duration: "25 min" },
  { id: "r21", subjectId: "cs401", topic: "Neural Networks", type: "quiz", title: "Neural Networks & Backprop Quiz", duration: "20 questions" },
  { id: "r22", subjectId: "cs202", topic: "Logic & Proofs", type: "video", title: "Propositional & Predicate Logic", duration: "20 min" },
  { id: "r23", subjectId: "cs202", topic: "Sets & Relations", type: "notes", title: "Sets, Relations & Functions Overview", duration: "PDF" },
  { id: "r24", subjectId: "cs202", topic: "Graph Theory", type: "quiz", title: "Graph Theory Problems & Proofs", duration: "16 questions" },
];

const SUBJECT_KEYWORDS = [
  { id: "cs301", keys: ["databas", "dbms", "sql", "er diagram"] },
  { id: "cs201", keys: ["data struct", "algorithm", "computers", "computer science", "science: computers"] },
  { id: "cs302", keys: ["operating system", " os"] },
  { id: "cs303", keys: ["network", "networking", "computers"] },
  { id: "cs401", keys: ["artificial", "machine learn", "science"] },
  { id: "cs202", keys: ["mathemat", "math"] },
];

export function matchSubject(category) {
  const c = String(category || "").toLowerCase();
  for (const s of SUBJECT_KEYWORDS) {
    if (s.keys.some((k) => c.includes(k))) return s.id;
  }
  return "cs201";
}

const BASELINE_TOPIC = 65;

function loadMigrated() {
  try {
    return JSON.parse(localStorage.getItem(MIGRATED_KEY) || "[]");
  } catch {
    return [];
  }
}

function migrateQuizHistory(data) {
  const migrated = loadMigrated();
  try {
    const history = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || "[]");
    history.forEach((h) => {
      if (migrated.includes(h.id)) return;
      const subjectId = matchSubject(h.category);
      const subject = SUBJECTS.find((s) => s.id === subjectId);
      const topic = subject ? subject.topics[h.id % subject.topics.length] : "General";
      data.attempts.push({
        id: `quiz-${h.id}`,
        subjectId,
        topic,
        date: h.dateISO || "2026-08-04",
        score: h.percentage,
        difficulty: h.difficulty || "medium",
        source: "quiz",
      });
      data.topicScores.push({ subjectId, topic, score: h.percentage });
      migrated.push(h.id);
    });
    localStorage.setItem(MIGRATED_KEY, JSON.stringify(migrated));
  } catch {
    // ignore
  }
}

export function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data.version == null) data.version = 1;
      return data;
    }
  } catch {
    // ignore
  }
  const data = JSON.parse(JSON.stringify(SEED));
  data.version = 1;
  data.attempts = [...data.attempts];
  data.topicScores = [...data.topicScores];
  data.sessions = [...data.sessions];
  data.assignments = [...data.assignments];
  migrateQuizHistory(data);
  return data;
}

export function getAnalyticsCached(data = loadData()) {
  const version = data.version || 1;
  try {
    const raw = localStorage.getItem(ANALYTICS_CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw);
      if (cached && cached.version === version) return cached.analytics;
    }
  } catch {
    // cache miss
  }
  const analytics = computeAnalytics(data);
  try {
    localStorage.setItem(ANALYTICS_CACHE_KEY, JSON.stringify({ version, analytics }));
  } catch {
    // storage full — analytics still returned in memory
  }
  return analytics;
}

export function saveData(data) {
  data.version = (data.version || 0) + 1;
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

export function getDataset() {
  return loadData();
}

export function recordQuizAttempt(result) {
  const data = loadData();
  const subjectId = matchSubject(result.category);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const topic = subject ? subject.topics[Math.floor(Math.random() * subject.topics.length)] : "General";
  const attempt = {
    id: `u-${Date.now()}`,
    subjectId,
    topic,
    date: result.dateISO || new Date().toISOString().slice(0, 10),
    score: result.percentage,
    difficulty: result.difficulty || "medium",
    source: "quiz",
  };
  data.attempts.push(attempt);
  data.topicScores.push({ subjectId, topic, score: result.percentage });
  saveData(data);
  return data;
}

export function recordStudySession(subjectId, hours) {
  const data = loadData();
  data.sessions.push({
    subjectId,
    date: new Date().toISOString().slice(0, 10),
    hours,
  });
  saveData(data);
  return data;
}

function avg(arr) {
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function linreg(points) {
  const n = points.length;
  if (n === 0) return { slope: 0, intercept: 0 };
  const xm = avg(points.map((p) => p[0]));
  const ym = avg(points.map((p) => p[1]));
  let num = 0, den = 0;
  for (const [x, y] of points) {
    num += (x - xm) * (y - ym);
    den += (x - xm) * (x - xm);
  }
  const slope = den === 0 ? 0 : num / den;
  return { slope, intercept: ym - slope * xm };
}

const DAY_MS = 86400000;

function toOrdinal(dateStr) {
  return new Date(dateStr).getTime() / DAY_MS;
}

function subjectExamDate(data, subjectId) {
  const exam = data.exams.find((e) => e.subjectId === subjectId);
  return exam ? exam.date : new Date().toISOString().slice(0, 10);
}

function topicMasteryFor(topic, subjectId, data) {
  const scores = data.topicScores.filter((t) => t.subjectId === subjectId && t.topic === topic);
  if (!scores.length) return BASELINE_TOPIC;
  return Math.round(avg(scores.map((s) => s.score)));
}

export function computeAnalytics(data = loadData()) {
  const subjects = SUBJECTS.map((subject) => {
    const attempts = data.attempts
      .filter((a) => a.subjectId === subject.id)
      .sort((a, b) => a.date.localeCompare(b.date));
    const sessions = data.sessions.filter((s) => s.subjectId === subject.id);
    const assignments = data.assignments.filter((a) => a.subjectId === subject.id && a.score != null);

    const topicMastery = subject.topics.map((topic) => ({
      topic,
      mastery: topicMasteryFor(topic, subject.id, data),
    }));

    const attemptAvg = attempts.length ? Math.round(avg(attempts.map((a) => a.score))) : null;
    const assignAvg = assignments.length ? Math.round(avg(assignments.map((a) => a.score))) : null;

    let composite = attemptAvg ?? BASELINE_TOPIC;
    if (attemptAvg != null && assignAvg != null) {
      composite = Math.round(attemptAvg * 0.6 + assignAvg * 0.4);
    }

    let predicted = null;
    let slope = 0;
    if (attempts.length >= 2) {
      const lr = linreg(attempts.map((a) => [toOrdinal(a.date), a.score]));
      slope = lr.slope;
      const examDate = subjectExamDate(data, subject.id);
      predicted = Math.round(clamp(lr.intercept + lr.slope * toOrdinal(examDate), 0, 100));
    } else if (attempts.length === 1) {
      predicted = attempts[0].score;
    }

    const totalHours = Math.round(data.sessions
      .filter((s) => s.subjectId === subject.id)
      .reduce((a, s) => a + s.hours, 0) * 100) / 100;
    const weeklyHours = Math.round((totalHours / 8) * 10) / 10;
    const sessionsCount = sessions.length;

    const trend = slope > 0.6 ? "Improving" : slope < -0.6 ? "Declining" : "Stable";

    return {
      ...subject,
      attempts,
      sessions,
      assignments,
      topicMastery,
      attemptAvg,
      assignAvg,
      composite,
      predicted,
      slope,
      totalHours,
      weeklyHours,
      sessionsCount,
      trend,
      examDate: subjectExamDate(data, subject.id),
    };
  });

  const strongTopics = [];
  const weakTopics = [];
  subjects.forEach((s) => {
    s.topicMastery.forEach((t) => {
      if (t.mastery >= 80) strongTopics.push({ subject: s, topic: t.topic, mastery: t.mastery });
      else if (t.mastery < 60) weakTopics.push({ subject: s, topic: t.topic, mastery: t.mastery });
    });
  });
  strongTopics.sort((a, b) => b.mastery - a.mastery);
  weakTopics.sort((a, b) => a.mastery - b.mastery);

  const predictedGpa = subjects.length
    ? avg(subjects.map((s) => (s.predicted ?? s.composite) / 25)).toFixed(2)
    : "0.00";

  const atRisk = subjects.filter((s) => s.predicted != null && s.predicted < s.target);

  const totalWeeklyHours = Math.round(subjects.reduce((a, s) => a + s.weeklyHours, 0) * 10) / 10;

  const overallTrend = avg(subjects.map((s) => s.slope)) > 0.3 ? "Improving" : avg(subjects.map((s) => s.slope)) < -0.3 ? "Declining" : "Stable";

  return {
    subjects,
    strongTopics,
    weakTopics,
    predictedGpa,
    atRisk,
    totalWeeklyHours,
    overallTrend,
    data,
  };
}

export { RESOURCES };

export function getResourcesFor(subjectId, topic) {
  return RESOURCES.filter((r) => r.subjectId === subjectId && r.topic === topic);
}
