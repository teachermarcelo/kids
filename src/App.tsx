import { useEffect, useMemo, useState } from "react";
import Background from "./components/Background";
import Gate from "./components/Gate";
import Dashboard from "./components/Dashboard";
import Lesson from "./components/Lesson";
import { topicById } from "./data/topics";
import type { Student } from "./lib/store";
import {
  loadCurrentId,
  loadStudents,
  MAX_STUDENTS,
  recordResult,
  saveCurrentId,
  saveStudents,
  starsFor,
  uid,
  xpFor,
} from "./lib/store";
import { isMuted, setMuted } from "./lib/audio";

type View = { v: "gate" } | { v: "dash" } | { v: "lesson"; topicId: string };

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => loadStudents());
  const [curId, setCurId] = useState<string | null>(() => loadCurrentId());
  const [view, setView] = useState<View>({ v: "gate" });
  const [muted, setMutedState] = useState(isMuted());

  // banco local: salva tudo automaticamente
  useEffect(() => saveStudents(students), [students]);
  useEffect(() => saveCurrentId(curId), [curId]);

  const student = useMemo(() => students.find((s) => s.id === curId) ?? null, [students, curId]);

  useEffect(() => {
    if (curId && !student) {
      setCurId(null);
      setView({ v: "gate" });
    }
  }, [curId, student]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  function toggleMute() {
    const m = !muted;
    setMuted(m);
    setMutedState(m);
  }

  function register(name: string, avatar: string, color: string): string | null {
    if (students.length >= MAX_STUDENTS) return "Turma cheia! Máximo de 10 alunos. 🙈";
    const s: Student = { id: uid(), name, avatar, color, createdAt: Date.now(), xp: 0, progress: {} };
    setStudents((p) => [...p, s]);
    return null;
  }

  function removeStudent(id: string) {
    setStudents((p) => p.filter((s) => s.id !== id));
    if (curId === id) {
      setCurId(null);
      setView({ v: "gate" });
    }
  }

  function finishLesson(topicId: string, correct: number, total: number) {
    const stars = starsFor(correct, total);
    const xp = xpFor(correct, stars);
    if (curId) setStudents((p) => recordResult(p, curId, topicId, correct, total));
    return { stars, xp };
  }

  function resetStudent(id: string) {
    setStudents((p) => p.map((s) => (s.id === id ? { ...s, xp: 0, progress: {} } : s)));
  }

  function downloadBackup() {
    const blob = new Blob(
      [JSON.stringify({ app: "english-kids-club", version: 1, savedAt: new Date().toISOString(), students }, null, 2)],
      { type: "application/json" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "english-kids-club-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importBackup(file: File): Promise<string | null> {
    return new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(String(r.result)) as { students?: unknown };
          if (!d || !Array.isArray(d.students)) throw new Error("inválido");
          const cleaned: Student[] = (d.students as Record<string, unknown>[])
            .filter((s) => s && typeof s === "object" && typeof (s as { name?: unknown }).name === "string")
            .slice(0, MAX_STUDENTS)
            .map((s) => {
              const o = s as Record<string, unknown>;
              return {
                id: typeof o.id === "string" ? o.id : uid(),
                name: String(o.name).slice(0, 20),
                avatar: typeof o.avatar === "string" ? o.avatar : "🦊",
                color: typeof o.color === "string" ? o.color : "#FF8A3D",
                createdAt: typeof o.createdAt === "number" ? o.createdAt : Date.now(),
                xp: typeof o.xp === "number" ? o.xp : 0,
                progress: o.progress && typeof o.progress === "object" ? (o.progress as Student["progress"]) : {},
              };
            });
          setStudents(cleaned);
          setCurId(null);
          setView({ v: "gate" });
          resolve(`✅ Turma restaurada: ${cleaned.length} aluno(s)!`);
        } catch {
          resolve("⚠️ Arquivo inválido — use um backup do English Kids Club.");
        }
      };
      r.onerror = () => resolve("⚠️ Não foi possível ler o arquivo.");
      r.readAsText(file);
    });
  }

  function clearAll() {
    setStudents([]);
    setCurId(null);
    setView({ v: "gate" });
  }

  const lessonTopic = view.v === "lesson" ? topicById(view.topicId) : undefined;

  return (
    <div className="min-h-screen">
      <Background />

      {view.v === "gate" && (
        <Gate
          students={students}
          onSelect={(id) => {
            setCurId(id);
            setView({ v: "dash" });
          }}
          onRegister={register}
          onDelete={removeStudent}
          onBackup={downloadBackup}
          onImport={importBackup}
          onClearAll={clearAll}
          muted={muted}
          onToggleMute={toggleMute}
        />
      )}

      {view.v === "dash" && student && (
        <Dashboard
          student={student}
          muted={muted}
          onToggleMute={toggleMute}
          onBack={() => setView({ v: "gate" })}
          onOpenLesson={(topicId) => setView({ v: "lesson", topicId })}
          onReset={resetStudent}
        />
      )}

      {view.v === "lesson" && student && lessonTopic && (
        <Lesson
          key={lessonTopic.id}
          student={student}
          topic={lessonTopic}
          onExit={() => setView({ v: "dash" })}
          onFinish={finishLesson}
          onNext={(topicId) => setView({ v: "lesson", topicId })}
        />
      )}
    </div>
  );
}
