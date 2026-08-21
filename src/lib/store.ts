import { TOPICS, topicsByLevel, type Topic } from "../data/topics";

export interface TopicResult {
  stars: number; // 0..3 best
  bestScore: number; // 0..100
  attempts: number;
  completedAt?: number;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  color: string;
  createdAt: number;
  xp: number;
  progress: Record<string, TopicResult>;
}

export const MAX_STUDENTS = 10;
export const TOTAL_TOPICS = TOPICS.length;
export const TOTAL_STARS = TOTAL_TOPICS * 3;

const STUDENTS_KEY = "ekc.students.v1";
const CURRENT_KEY = "ekc.current.v1";

export function uid(): string {
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  } catch {
    /* ignore */
  }
  return "id-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function loadStudents(): Student[] {
  try {
    const raw = localStorage.getItem(STUDENTS_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter((s) => s && typeof s.id === "string" && typeof s.name === "string");
  } catch {
    return [];
  }
}

export function saveStudents(students: Student[]) {
  try {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  } catch {
    /* storage full or blocked */
  }
}

export function loadCurrentId(): string | null {
  try {
    return localStorage.getItem(CURRENT_KEY);
  } catch {
    return null;
  }
}

export function saveCurrentId(id: string | null) {
  try {
    if (id) localStorage.setItem(CURRENT_KEY, id);
    else localStorage.removeItem(CURRENT_KEY);
  } catch {
    /* ignore */
  }
}

/* ---------- scoring ---------- */

export function starsFor(correct: number, total: number): number {
  if (total <= 0) return 0;
  const p = correct / total;
  if (p >= 1) return 3;
  if (p >= 0.75) return 2;
  if (p >= 0.5) return 1;
  return 0;
}

export function xpFor(correct: number, stars: number): number {
  return correct * 10 + stars * 15;
}

/* ---------- derived stats ---------- */

export function totalStars(s: Student): number {
  return Object.values(s.progress).reduce((acc, r) => acc + (r?.stars || 0), 0);
}

export function completedCount(s: Student): number {
  return Object.values(s.progress).filter((r) => (r?.stars || 0) >= 1).length;
}

export function levelStats(s: Student, level: number) {
  const topics = topicsByLevel(level);
  const done = topics.filter((t) => (s.progress[t.id]?.stars || 0) >= 1).length;
  return { done, total: topics.length };
}

export function nextTopic(s: Student): Topic | null {
  return TOPICS.find((t) => (s.progress[t.id]?.stars || 0) < 1) ?? null;
}

export function topicAfter(topicId: string, s: Student): Topic | null {
  const idx = TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1) return null;
  return TOPICS.slice(idx + 1).find((t) => (s.progress[t.id]?.stars || 0) < 1) ?? null;
}

const BADGES: { min: number; name: string; em: string }[] = [
  { min: 0, name: "Explorador", em: "🧭" },
  { min: 150, name: "Aventureiro", em: "🗺️" },
  { min: 400, name: "Herói do Inglês", em: "⚡" },
  { min: 800, name: "Mestre das Palavras", em: "🏆" },
  { min: 1500, name: "Lenda Bilíngue", em: "🌟" },
];

export function badgeFor(xp: number) {
  let b = BADGES[0];
  for (const x of BADGES) if (xp >= x.min) b = x;
  return b;
}

/* ---------- mutations ---------- */

export function recordResult(
  students: Student[],
  studentId: string,
  topicId: string,
  correct: number,
  total: number
): Student[] {
  const stars = starsFor(correct, total);
  const gain = xpFor(correct, stars);
  const pct = Math.round((correct / Math.max(total, 1)) * 100);
  return students.map((s) => {
    if (s.id !== studentId) return s;
    const prev = s.progress[topicId];
    const result: TopicResult = {
      stars: Math.max(prev?.stars || 0, stars),
      bestScore: Math.max(prev?.bestScore || 0, pct),
      attempts: (prev?.attempts || 0) + 1,
      completedAt: prev?.completedAt ?? (stars >= 1 ? Date.now() : undefined),
    };
    if (stars >= 1 && !prev?.completedAt) result.completedAt = Date.now();
    return { ...s, xp: s.xp + gain, progress: { ...s.progress, [topicId]: result } };
  });
}
