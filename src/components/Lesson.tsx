import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { LEVELS, type Topic } from "../data/topics";
import type { Student } from "../lib/store";
import { topicAfter, TOTAL_TOPICS, completedCount } from "../lib/store";
import { buildQuiz, type Question } from "../lib/quiz";
import { sfxCorrect, sfxWrong, sfxWin, sfxPop, speak } from "../lib/audio";
import Owl, { type OwlMood } from "./Owl";
import { IconPlay, IconSpeaker, IconStar, IconX, IMG_WIN, MascotImg, Stars } from "./ui";

const PRAISE = ["Mandou bem! 🎉", "Isso aí! ⭐", "Excelente! 🚀", "You got it! 🎈", "Arrasou! 🌟"];
const CONFETTI_COLORS = ["#FFD23F", "#FF8A3D", "#2E9BE8", "#21B573", "#FF6B6B", "#9B5DE5"];

interface Props {
  student: Student;
  topic: Topic;
  onExit: () => void;
  onFinish: (topicId: string, correct: number, total: number) => { stars: number; xp: number };
  onNext: (topicId: string) => void;
}

export default function Lesson({ student, topic, onExit, onFinish, onNext }: Props) {
  const [questions, setQuestions] = useState<Question[]>(() => buildQuiz(topic));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [phase, setPhase] = useState<"ask" | "fb" | "done">("ask");
  const [correctCount, setCorrectCount] = useState(0);
  const [lastOk, setLastOk] = useState(false);
  const [result, setResult] = useState<{ stars: number; xp: number } | null>(null);
  const [praise] = useState(() => PRAISE[Math.floor(Math.random() * PRAISE.length)]);
  const timer = useRef<number | null>(null);

  const q = questions[idx];
  const total = questions.length;
  const level = LEVELS[topic.level];
  const answerIdx = q.options.findIndex((o) => o === q.answer);

  // fala automática nas perguntas de ouvir
  useEffect(() => {
    if (q.type === "listen" && phase === "ask") {
      const t = window.setTimeout(() => speak(q.word.en), 450);
      return () => window.clearTimeout(t);
    }
  }, [idx, q, phase]);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  function miniConfetti() {
    confetti({
      particleCount: 26,
      spread: 70,
      startVelocity: 26,
      origin: { x: 0.25 + Math.random() * 0.5, y: 0.4 },
      colors: CONFETTI_COLORS,
      scalar: 0.85,
      ticks: 130,
      zIndex: 60,
    });
  }

  function bigConfetti() {
    confetti({ particleCount: 140, spread: 95, origin: { y: 0.55 }, colors: CONFETTI_COLORS, zIndex: 60 });
    window.setTimeout(() => confetti({ particleCount: 90, spread: 120, origin: { y: 0.4 }, colors: CONFETTI_COLORS, zIndex: 60 }), 350);
  }

  function pick(i: number) {
    if (phase !== "ask") return;
    const ok = q.options[i] === q.answer;
    setPicked(i);
    setPhase("fb");
    setLastOk(ok);
    const newCorrect = correctCount + (ok ? 1 : 0);
    if (ok) {
      sfxCorrect();
      miniConfetti();
    } else {
      sfxWrong();
    }
    speak(q.word.en);
    timer.current = window.setTimeout(() => {
      if (idx + 1 < total) {
        setCorrectCount(newCorrect);
        setIdx(idx + 1);
        setPicked(null);
        setPhase("ask");
      } else {
        setCorrectCount(newCorrect);
        const res = onFinish(topic.id, newCorrect, total);
        setResult(res);
        setPhase("done");
        sfxWin();
        bigConfetti();
      }
    }, 1700);
  }

  function restart() {
    sfxPop();
    setQuestions(buildQuiz(topic));
    setIdx(0);
    setPicked(null);
    setPhase("ask");
    setCorrectCount(0);
    setResult(null);
  }

  /* ---------------- tela final ---------------- */
  if (phase === "done" && result) {
    const next = topicAfter(topic.id, student);
    const allDone = completedCount(student) >= TOTAL_TOPICS;
    const msg =
      result.stars === 3 ? "PERFEITO! 🏆" : result.stars === 2 ? "Muito bem! 🎉" : result.stars === 1 ? "Bom começo! 💪" : "Vamos tentar de novo? 🤗";
    return (
      <div className="anim-rise relative z-10 mx-auto max-w-2xl px-4 pb-24">
        <div className="sticker mt-8 p-7 text-center">
          <div className="mx-auto h-52 w-52 overflow-hidden rounded-[46%_54%_52%_48%/52%_46%_54%_48%] border-[3px] border-ink bg-[#E4F4FF] sm:h-60 sm:w-60">
            <MascotImg src={IMG_WIN} alt="Pipo comemorando com confetes" className="h-full w-full object-cover" mood="cheer" />
          </div>
          <h1 className="font-display mt-5 text-3xl font-semibold sm:text-4xl">{msg}</h1>
          <p className="mt-1 text-base font-bold text-inksoft">
            Tópico {topic.em} <b className="text-ink">{topic.en}</b> concluído!
          </p>

          <div className="mt-4 flex justify-center">
            <Stars n={result.stars} size={54} animate />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <span className="rounded-full border-[3px] border-ink bg-[#E2F8EC] px-4 py-2 text-sm font-extrabold text-grassdeep">
              ✅ {correctCount} de {total} acertos
            </span>
            <span className="rounded-full border-[3px] border-ink bg-sun px-4 py-2 text-sm font-extrabold">
              ⚡ +{result.xp} XP
            </span>
            {allDone && (
              <span className="rounded-full border-[3px] border-ink bg-[#FFE7E7] px-4 py-2 text-sm font-extrabold text-coraldeep">
                🏆 Jornada completa!
              </span>
            )}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button onClick={restart} className="btn3d bg-paper px-5 py-3 font-extrabold">
              🔁 Jogar de novo
            </button>
            <button onClick={() => { sfxPop(); onExit(); }} className="btn3d bg-[#E3F2FE] px-5 py-3 font-extrabold text-skydeep">
              🗺️ Ver mapa
            </button>
            {next && (
              <button
                onClick={() => { sfxPop(); onNext(next.id); }}
                className="btn3d inline-flex items-center gap-2 bg-tang px-6 py-3 font-display text-lg font-semibold text-paper"
              >
                Próxima aventura <IconPlay size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- jogo ---------------- */
  const mood: OwlMood = phase === "fb" ? (lastOk ? "cheer" : "sad") : "happy";
  const bubble =
    phase === "fb"
      ? lastOk
        ? praise
        : `Ops! A resposta era "${q.answer}" 💪`
      : q.type === "pt2en"
        ? `Como se diz "${q.word.pt}" em inglês?`
        : q.type === "en2pt"
          ? `O que significa "${q.word.en}"?`
          : "Ouça com atenção! 🔊 Qual palavra você ouviu?";

  return (
    <div className="anim-rise relative z-10 mx-auto max-w-3xl px-4 pb-24">
      {/* topo */}
      <div className="mt-5 flex items-center gap-3">
        <button onClick={() => { sfxPop(); onExit(); }} className="btn3d bg-paper p-2.5 text-ink" aria-label="Sair da lição" title="Voltar ao mapa">
          <IconX size={18} />
        </button>
        <span className="flex min-w-0 items-center gap-2 rounded-full border-[3px] border-ink px-4 py-1.5 font-display text-sm font-semibold text-paper sm:text-base" style={{ background: level.color }}>
          {topic.em} <span className="truncate">{topic.en}</span>
        </span>
        <span className="ml-auto rounded-full border-[3px] border-ink bg-paper px-3 py-1.5 text-sm font-extrabold">
          {idx + 1}/{total}
        </span>
      </div>

      {/* progresso */}
      <div className="mt-4 flex gap-1.5">
        {questions.map((_, i) => (
          <span
            key={i}
            className={`h-3 flex-1 rounded-full border-2 border-ink/70 transition-colors duration-300 ${
              i < idx || phase === "fb" ? (i < idx ? "bg-grass" : "bg-sun") : i === idx ? "bg-sun" : "bg-paper"
            }`}
          />
        ))}
      </div>

      {/* mascote + fala */}
      <div className="mt-5 flex items-end gap-2 sm:gap-4">
        <div className={`shrink-0 transition-transform duration-300 ${mood === "cheer" ? "-rotate-6 scale-105" : mood === "sad" ? "rotate-3" : ""}`}>
          <Owl mood={mood} size={112} className="anim-floaty" />
        </div>
        <div key={`${idx}-${phase}`} className="sticker anim-pop mb-4 flex-1 rounded-bl-[6px] px-4 py-3.5">
          <p className="font-display text-lg font-medium leading-snug sm:text-xl">{bubble}</p>
        </div>
      </div>

      {/* pergunta */}
      <div className="sticker mt-2 p-6 text-center">
        {q.type === "listen" ? (
          <button
            onClick={() => { sfxPop(); speak(q.word.en); }}
            className="btn3d anim-pulse-ring mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-sky text-paper"
            aria-label="Ouvir a palavra"
            title="Ouvir de novo"
          >
            <IconSpeaker size={52} />
          </button>
        ) : (
          <div key={idx} className="anim-pop">
            <span className="block text-[5.2rem] leading-none sm:text-[6rem]">{q.word.em}</span>
            {q.type === "en2pt" && (
              <span className="mt-3 inline-flex items-center gap-2.5 rounded-full border-[3px] border-ink bg-[#E3F2FE] px-5 py-2">
                <span className="font-display text-2xl font-semibold text-skydeep">{q.word.en}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); sfxPop(); speak(q.word.en); }}
                  className="rounded-full border-2 border-ink bg-paper p-1.5 text-skydeep transition hover:scale-110"
                  aria-label="Ouvir palavra"
                >
                  <IconSpeaker size={16} />
                </button>
              </span>
            )}
            {q.type === "pt2en" && (
              <span className="mt-3 inline-block rounded-full border-[3px] border-ink bg-blush px-5 py-2 font-display text-2xl font-semibold text-coraldeep">
                {q.word.pt}
              </span>
            )}
          </div>
        )}
        {q.type === "listen" && (
          <p className="mt-3 text-sm font-extrabold text-inksoft">Toque no alto-falante para ouvir de novo 🔁</p>
        )}
      </div>

      {/* opções */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((opt, i) => {
          let cls = "bg-paper";
          if (phase === "fb") {
            if (i === answerIdx) cls = "bg-grass text-paper";
            else if (i === picked) cls = "bg-coral text-paper anim-shake";
            else cls = "bg-paper opacity-45";
          }
          return (
            <button
              key={`${idx}-${i}`}
              onClick={() => pick(i)}
              disabled={phase !== "ask"}
              className={`btn3d relative flex min-h-[64px] items-center justify-center gap-2.5 px-4 py-3.5 text-lg font-extrabold sm:text-xl ${cls} anim-pop`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {q.type === "listen" && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => { e.stopPropagation(); sfxPop(); speak(opt); }}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); sfxPop(); speak(opt); } }}
                  className="rounded-full border-2 border-ink bg-paper p-1.5 text-skydeep transition hover:scale-110"
                  aria-label={`Ouvir ${opt}`}
                >
                  <IconSpeaker size={15} />
                </span>
              )}
              {opt}
              {phase === "fb" && i === answerIdx && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="anim-pop">
                  <circle cx="12" cy="12" r="10" fill="#FDFEFF" stroke="#263049" strokeWidth="2" />
                  <path d="m7.5 12.5 3 3 6-6.5" stroke="#128A54" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs font-extrabold text-inksoft">
        💡 Dica: toque no <IconSpeaker size={12} /> para ouvir a pronúncia em inglês
      </p>

      {/* estrelinhas conquistadas até agora */}
      <div className="mt-4 flex justify-center">
        <span className="flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-paper px-4 py-1.5 text-sm font-extrabold">
          <IconStar size={15} /> {correctCount} acertos até agora
        </span>
      </div>
    </div>
  );
}
