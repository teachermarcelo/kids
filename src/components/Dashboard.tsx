import { useState } from "react";
import { LEVELS, TOPICS, topicsByLevel } from "../data/topics";
import type { Student } from "../lib/store";
import {
  badgeFor,
  completedCount,
  levelStats,
  nextTopic,
  TOTAL_STARS,
  TOTAL_TOPICS,
  totalStars,
} from "../lib/store";
import { sfxClick, sfxPop } from "../lib/audio";
import Owl from "./Owl";
import { Bar, IconArrowLeft, IconBolt, IconPlay, IconSpeaker, IconStar, IconX, ProgressRing, Stars } from "./ui";

interface Props {
  student: Student;
  muted: boolean;
  onToggleMute: () => void;
  onBack: () => void;
  onOpenLesson: (topicId: string) => void;
  onReset: (id: string) => void;
}

export default function Dashboard({ student, muted, onToggleMute, onBack, onOpenLesson, onReset }: Props) {
  const [showProgress, setShowProgress] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const done = completedCount(student);
  const stars = totalStars(student);
  const pct = Math.round((done / TOTAL_TOPICS) * 100);
  const badge = badgeFor(student.xp);
  const next = nextTopic(student);

  return (
    <div className="anim-rise relative z-10 mx-auto max-w-6xl px-4 pb-24">
      {/* topo */}
      <header className="sticker mt-5 flex flex-wrap items-center gap-3 p-3.5">
        <button onClick={() => { sfxClick(); onBack(); }} className="btn3d bg-paper p-2.5 text-ink" aria-label="Trocar de aluno" title="Trocar de aluno">
          <IconArrowLeft size={20} />
        </button>
        <span className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-ink text-2xl" style={{ background: student.color }}>
          {student.avatar}
        </span>
        <div className="min-w-0">
          <p className="font-display truncate text-xl font-semibold leading-tight sm:text-2xl">{student.name}</p>
          <p className="text-xs font-extrabold text-inksoft">{badge.em} {badge.name}</p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-sun px-3 py-1.5 text-sm font-extrabold">
            <IconBolt size={16} /> {student.xp} XP
          </span>
          <span className="flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-paper px-3 py-1.5 text-sm font-extrabold">
            <IconStar size={16} /> {stars}/{TOTAL_STARS}
          </span>
          <button onClick={() => { sfxClick(); setShowProgress(true); }} className="btn3d bg-[#E3F2FE] px-3.5 py-2 text-sm font-extrabold text-skydeep">
            📊 Progresso
          </button>
          <button onClick={() => { sfxClick(); onToggleMute(); }} className="btn3d bg-paper p-2.5 text-ink" aria-label="Alternar som" title={muted ? "Ativar som" : "Silenciar"}>
            <IconSpeaker size={20} off={muted} />
          </button>
        </div>
      </header>

      {/* boas-vindas */}
      <section className="sticker mt-5 flex flex-col items-center gap-4 p-6 sm:flex-row sm:gap-6">
        <Owl mood={done === TOTAL_TOPICS ? "cheer" : "happy"} size={128} className="anim-floaty shrink-0" />
        <div className="flex-1 text-center sm:text-left">
          <h1 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {done === 0
              ? `Oi, ${student.name}! Pronto para a primeira aventura? 🎒`
              : done === TOTAL_TOPICS
                ? `Uau, ${student.name}! Você completou as 50 aventuras! 🏆`
                : `Oi, ${student.name}! Vamos continuar a aventura? 🚀`}
          </h1>
          <p className="mt-1.5 font-bold text-inksoft">
            {done === TOTAL_TOPICS
              ? "Que tal revisar um tópico e garantir as 3 estrelinhas em tudo?"
              : `Você já conquistou ${stars} ⭐ e ${done} ${done === 1 ? "tópico" : "tópicos"}. Continue assim!`}
          </p>
          {next && (
            <button
              onClick={() => { sfxPop(); onOpenLesson(next.id); }}
              className="btn3d anim-pulse-ring mt-4 inline-flex items-center gap-2.5 bg-tang px-6 py-3.5 font-display text-lg font-semibold text-paper"
            >
              <IconPlay size={20} />
              Continuar: {next.em} {next.en}
            </button>
          )}
        </div>
        <div className="hidden shrink-0 sm:block">
          <ProgressRing pct={pct} size={128} stroke={13} color="#FFD23F">
            <span className="font-display text-3xl font-bold">{pct}%</span>
            <span className="text-[11px] font-extrabold text-inksoft">da jornada</span>
          </ProgressRing>
        </div>
      </section>

      {/* faixas por nível */}
      <section className="sticker mt-5 grid gap-5 p-5 sm:grid-cols-3">
        {LEVELS.map((lv, i) => {
          const st = levelStats(student, i);
          const lp = Math.round((st.done / st.total) * 100);
          return (
            <div key={lv.cefr} className="flex items-center gap-3.5 rounded-[16px] border-[3px] border-ink/12 p-3.5" style={{ background: lv.soft }}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border-[3px] border-ink bg-paper text-2xl">{lv.em}</span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-semibold leading-tight">
                  {lv.name} <span className="text-xs font-bold text-inksoft">· {lv.cefr}</span>
                </p>
                <p className="text-[11px] font-extrabold text-inksoft">{lv.desc}</p>
                <div className="mt-1.5"><Bar pct={lp} color={lv.color} h={7} /></div>
              </div>
              <span className="font-display shrink-0 text-lg font-bold" style={{ color: lv.deep }}>{st.done}/{st.total}</span>
            </div>
          );
        })}
      </section>

      {/* jornada */}
      {LEVELS.map((lv, li) => {
        const topics = topicsByLevel(li);
        const st = levelStats(student, li);
        return (
          <section key={lv.cefr} className="mt-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full border-[3px] border-ink px-4 py-1.5 font-display text-lg font-semibold text-paper" style={{ background: lv.color }}>
                {lv.em} {lv.name} · {lv.cefr}
              </span>
              <span className="text-sm font-extrabold text-inksoft">{lv.desc}</span>
              <span className="ml-auto rounded-full border-[3px] border-ink bg-paper px-3 py-1 text-sm font-extrabold" style={{ color: lv.deep }}>
                {st.done}/{st.total} completos
              </span>
            </div>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {topics.map((t) => {
                const r = student.progress[t.id];
                const isDone = (r?.stars || 0) >= 1;
                const isNext = next?.id === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => { sfxPop(); onOpenLesson(t.id); }}
                    className="card-hover sticker relative rounded-[18px] p-4 text-left"
                    style={isNext ? { outline: "4px solid #FFD23F", outlineOffset: "2px" } : undefined}
                  >
                    {isNext && (
                      <span className="absolute -top-3 right-3 rounded-full border-[3px] border-ink bg-sun px-2.5 py-0.5 text-[11px] font-extrabold">
                        ▶ SUA VEZ
                      </span>
                    )}
                    <span className="flex items-start justify-between gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border-[3px] border-ink text-2xl" style={{ background: lv.soft }}>
                        {t.em}
                      </span>
                      <Stars n={r?.stars || 0} size={15} />
                    </span>
                    <span className="font-display mt-2.5 block text-lg font-semibold leading-tight">{t.en}</span>
                    <span className="block text-xs font-extrabold text-inksoft">{t.pt} · {t.words.length} palavras</span>
                    <span className="mt-3 flex items-center gap-2">
                      {isDone ? (
                        <span className="rounded-full border-2 border-grassdeep/40 bg-[#E2F8EC] px-2.5 py-0.5 text-[11px] font-extrabold text-grassdeep">
                          ✓ Concluído{r && r.attempts > 1 ? ` · ${r.attempts}x` : ""}
                        </span>
                      ) : isNext ? (
                        <span className="anim-bounce-soft inline-flex items-center gap-1 rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 text-[11px] font-extrabold">
                          <IconPlay size={11} /> Jogar
                        </span>
                      ) : (
                        <span className="rounded-full border-2 border-ink/20 bg-paper px-2.5 py-0.5 text-[11px] font-extrabold text-inksoft">
                          Explorar
                        </span>
                      )}
                      {r && r.bestScore > 0 && !isDone && (
                        <span className="text-[11px] font-extrabold text-inksoft">melhor: {r.bestScore}%</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* modal progresso completo */}
      {showProgress && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4" onClick={() => { setShowProgress(false); setConfirmReset(false); }}>
          <div className="sticker anim-pop flex max-h-[88vh] w-full max-w-2xl flex-col p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-ink text-2xl" style={{ background: student.color }}>{student.avatar}</span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display truncate text-2xl font-semibold">Progresso de {student.name}</h2>
                <p className="text-xs font-extrabold text-inksoft">
                  <IconBolt size={12} /> {student.xp} XP · ⭐ {stars}/{TOTAL_STARS} · 🗺️ {done}/{TOTAL_TOPICS} tópicos
                </p>
              </div>
              <button onClick={() => { sfxClick(); setShowProgress(false); setConfirmReset(false); }} className="btn3d bg-paper p-2" aria-label="Fechar">
                <IconX size={18} />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto pr-1">
              {LEVELS.map((lv, li) => (
                <div key={lv.cefr} className="mb-4">
                  <p className="font-display sticky top-0 z-10 mb-1.5 rounded-full border-[3px] border-ink px-3 py-1 text-sm font-semibold text-paper" style={{ background: lv.color }}>
                    {lv.em} {lv.name} · {lv.cefr}
                  </p>
                  {topicsByLevel(li).map((t) => {
                    const r = student.progress[t.id];
                    return (
                      <div key={t.id} className="flex items-center gap-3 border-b-2 border-ink/10 py-2">
                        <span className="text-xl">{t.em}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-extrabold leading-tight">{t.en}</span>
                          <span className="block text-[11px] font-bold text-inksoft">{t.pt}</span>
                        </span>
                        {r ? (
                          <>
                            <span className="text-[11px] font-extrabold text-inksoft">{r.bestScore}% · {r.attempts}x</span>
                            <Stars n={r.stars} size={13} />
                          </>
                        ) : (
                          <span className="text-[11px] font-extrabold text-ink/35">não jogado</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 border-t-[3px] border-ink/10 pt-4">
              <p className="text-xs font-bold text-inksoft">💾 Salvo automaticamente neste navegador</p>
              <button
                onClick={() => {
                  sfxClick();
                  if (!confirmReset) { setConfirmReset(true); return; }
                  onReset(student.id);
                  setConfirmReset(false);
                  setShowProgress(false);
                }}
                className={`btn3d px-4 py-2 text-sm font-extrabold ${confirmReset ? "bg-coral text-paper" : "bg-[#FFE7E7] text-coraldeep"}`}
              >
                {confirmReset ? "Clique de novo para confirmar!" : "Zerar progresso"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
