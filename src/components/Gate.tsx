import { useRef, useState } from "react";
import confetti from "canvas-confetti";
import type { Student } from "../lib/store";
import { MAX_STUDENTS, completedCount, totalStars, TOTAL_TOPICS } from "../lib/store";
import { sfxClick, sfxPop } from "../lib/audio";
import Owl from "./Owl";
import { Bar, IconDownload, IconSpeaker, IconTrash, IconUpload, IMG_HERO, MascotImg, Stars } from "./ui";

const AVATARS = ["🦊", "🐼", "🐸", "🦄", "🐯", "🐙", "🦖", "🐨", "🐰", "🦁", "🐵", "🐧"];
const COLORS = ["#FF8A3D", "#2E9BE8", "#21B573", "#FF6B6B", "#9B5DE5", "#F0A800"];

interface Props {
  students: Student[];
  onSelect: (id: string) => void;
  onRegister: (name: string, avatar: string, color: string) => string | null;
  onDelete: (id: string) => void;
  onBackup: () => void;
  onImport: (file: File) => Promise<string | null>;
  onClearAll: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export default function Gate({
  students,
  onSelect,
  onRegister,
  onDelete,
  onBackup,
  onImport,
  onClearAll,
  muted,
  onToggleMute,
}: Props) {
  const [showReg, setShowReg] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [err, setErr] = useState("");
  const [confirmDel, setConfirmDel] = useState<Student | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [toast, setToast] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const full = students.length >= MAX_STUDENTS;

  function submitRegister() {
    const n = name.trim();
    if (n.length < 2) {
      setErr("Digite um nome com pelo menos 2 letras.");
      return;
    }
    const e = onRegister(n, avatar, color);
    if (e) {
      setErr(e);
      return;
    }
    confetti({ particleCount: 130, spread: 85, origin: { y: 0.6 }, colors: ["#FFD23F", "#FF8A3D", "#2E9BE8", "#21B573", "#FF6B6B"] });
    setShowReg(false);
    setName("");
    setErr("");
    setAvatar(AVATARS[Math.floor(Math.random() * AVATARS.length)]);
  }

  async function handleImport(f: File | undefined) {
    if (!f) return;
    const r = await onImport(f);
    setToast(r || "");
    window.setTimeout(() => setToast(""), 4000);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="anim-rise">
      {/* header */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-6">
        <div className="flex items-center gap-3">
          <span className="anim-floaty">
            <Owl size={58} mood="happy" />
          </span>
          <div>
            <p className="font-display text-2xl font-semibold leading-none sm:text-3xl">
              English <span className="text-tang">Kids</span> <span className="text-sky">Club</span>
            </p>
            <p className="text-xs font-bold tracking-wide text-inksoft">inglês para aventureiros de 7 a 12 anos</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border-[3px] border-ink bg-paper px-3 py-1.5 text-sm font-extrabold sm:block">
            🎒 {students.length}/{MAX_STUDENTS} alunos
          </span>
          <button
            onClick={() => { sfxClick(); onToggleMute(); }}
            className="btn3d bg-paper p-2.5 text-ink"
            title={muted ? "Ativar som" : "Silenciar"}
            aria-label="Alternar som"
          >
            <IconSpeaker size={22} off={muted} />
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto mt-8 grid max-w-6xl items-start gap-8 px-4 pb-24 lg:grid-cols-[1.05fr_1fr]">
        {/* hero */}
        <section className="pt-2">
          <div className="relative mx-auto w-fit">
            <div className="anim-floaty h-64 w-64 overflow-hidden rounded-[46%_54%_52%_48%/52%_46%_54%_48%] border-[3px] border-ink bg-[#E4F4FF] shadow-[0_8px_0_rgba(38,48,73,0.85)] sm:h-72 sm:w-72">
              <MascotImg src={IMG_HERO} alt="Pipo, a coruja mascote do English Kids Club" className="h-full w-full object-cover" mood="happy" />
            </div>
            <span className="sticker anim-wiggle absolute -right-10 top-4 hidden rounded-full px-3 py-1.5 text-sm font-extrabold sm:block">
              🔊 pronúncia real
            </span>
            <span className="sticker absolute -left-12 bottom-6 hidden rounded-full px-3 py-1.5 text-sm font-extrabold sm:block">
              ⭐ ganhe estrelas
            </span>
          </div>

          <h1 className="font-display mx-auto mt-7 max-w-xl text-center text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.3rem]">
            Aprender inglês é uma{" "}
            <span className="relative inline-block text-tang">
              grande aventura!
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 220 12" fill="none" preserveAspectRatio="none">
                <path d="M3 8 Q 60 2 110 7 T 217 6" stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-center text-lg font-semibold text-inksoft">
            50 tópicos do quadro europeu (CEFR) com joguinhos de vocabulário, estrelas, XP e medalhas — do{" "}
            <b className="text-grassdeep">Pre-A1</b> ao <b className="text-coraldeep">A2</b>.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="rounded-full border-[3px] border-ink bg-[#E2F8EC] px-4 py-1.5 font-display text-sm font-semibold">🌱 Starter · Pre-A1</span>
            <span className="rounded-full border-[3px] border-ink bg-[#E3F2FE] px-4 py-1.5 font-display text-sm font-semibold">⭐ Movers · A1</span>
            <span className="rounded-full border-[3px] border-ink bg-[#FFE7E7] px-4 py-1.5 font-display text-sm font-semibold">🚀 Flyers · A2</span>
          </div>

          <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-[15px] font-bold text-ink">
            {["50 tópicos com desenhos e joguinhos de ouvir e escolher", "Cada aluno ganha estrelas, XP e medalhas", "O progresso fica salvo aqui — nada se perde ao fechar"].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <svg width="22" height="22" viewBox="0 0 24 24" className="mt-0.5 shrink-0">
                  <circle cx="12" cy="12" r="10" fill="#21B573" stroke="#263049" strokeWidth="2" />
                  <path d="m7.5 12.5 3 3 6-6.5" stroke="#FDFEFF" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* painel da turma */}
        <section className="sticker p-5 sm:p-7">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">Quem vai jogar hoje?</h2>
              <p className="text-sm font-bold text-inksoft">Toque no seu nome para começar 🎮</p>
            </div>
          </div>

          {students.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-[18px] border-[3px] border-dashed border-ink/35 px-4 py-8 text-center">
              <Owl mood="idle" size={92} className="anim-floaty" />
              <p className="font-display mt-3 text-lg font-semibold">Ainda não tem ninguém na turma!</p>
              <p className="text-sm font-bold text-inksoft">Cadastre seu primeiro aluno aqui embaixo. 👇</p>
            </div>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {students.map((s, i) => {
                const done = completedCount(s);
                const pct = Math.round((done / TOTAL_TOPICS) * 100);
                return (
                  <div key={s.id} className="relative anim-pop" style={{ animationDelay: `${i * 0.05}s` }}>
                    <button
                      onClick={() => { sfxPop(); onSelect(s.id); }}
                      className="card-hover sticker w-full rounded-[18px] p-3.5 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-ink text-3xl"
                          style={{ background: s.color }}
                        >
                          {s.avatar}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-lg font-semibold leading-tight">{s.name}</span>
<span className="mt-0.5 block text-xs font-extrabold text-inksoft">
  ⭐ {totalStars(s)} estrelas · 🗺️ {done}/{TOTAL_TOPICS} tópicos
</span>                          <span className="mt-1.5 block"><Bar pct={pct} color={s.color} h={7} /></span>
                        </span>
                      </span>
                    </button>
                    <button
                      onClick={() => { sfxClick(); setConfirmDel(s); }}
                      className="absolute -right-2 -top-2 rounded-full border-[3px] border-ink bg-paper p-1.5 text-coraldeep transition hover:scale-110 hover:bg-[#FFE7E7]"
                      title={`Remover ${s.name}`}
                      aria-label={`Remover ${s.name}`}
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <button
            onClick={() => { sfxClick(); if (full) { setToast("Turma cheia! Máximo de 10 alunos. 🙈"); window.setTimeout(() => setToast(""), 3500); return; } setErr(""); setShowReg(true); }}
            className={`mt-3 flex w-full flex-col items-center justify-center gap-1 rounded-[18px] border-[3px] border-dashed px-4 py-5 font-display text-lg font-semibold transition ${
              full ? "border-ink/25 text-ink/40" : "border-ink/45 text-inksoft hover:-translate-y-0.5 hover:border-tang hover:text-tang"
            }`}
          >
            <span className="text-2xl leading-none">{full ? "🔒" : "➕"}</span>
            {full ? "Turma cheia (10 alunos)" : "Cadastrar novo aluno"}
          </button>

          {/* área do professor */}
          <div className="mt-6 rounded-[16px] border-[3px] border-ink/15 bg-[#F3F7FB] p-4">
            <p className="font-display text-sm font-semibold text-ink">🍎 Área do professor</p>
            <p className="mt-1 text-xs font-bold leading-relaxed text-inksoft">
              Os dados ficam salvos <b>neste navegador</b> (banco local). Baixe um backup para não correr riscos ou levar para outro computador.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => { sfxClick(); onBackup(); }} className="btn3d flex items-center gap-1.5 bg-paper px-3 py-1.5 text-xs font-extrabold">
                <IconDownload size={15} /> Backup
              </button>
              <button onClick={() => { sfxClick(); fileRef.current?.click(); }} className="btn3d flex items-center gap-1.5 bg-paper px-3 py-1.5 text-xs font-extrabold">
                <IconUpload size={15} /> Restaurar
              </button>
              <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={(e) => handleImport(e.target.files?.[0])} />
              {students.length > 0 && (
                <button onClick={() => { sfxClick(); setConfirmClear(true); }} className="btn3d flex items-center gap-1.5 bg-[#FFE7E7] px-3 py-1.5 text-xs font-extrabold text-coraldeep">
                  <IconTrash size={15} /> Zerar tudo
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      {toast && (
        <div className="anim-pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border-[3px] border-ink bg-sun px-5 py-2.5 font-extrabold shadow-[0_5px_0_#263049]">
          {toast}
        </div>
      )}

      {/* modal: novo aluno */}
      {showReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4" onClick={() => setShowReg(false)}>
          <div className="sticker anim-pop w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-2xl font-semibold">Novo aluno na turma! 🎉</h2>
            <label className="mt-4 block text-sm font-extrabold text-inksoft">Nome do aluno</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => { setName(e.target.value); setErr(""); }}
              onKeyDown={(e) => e.key === "Enter" && submitRegister()}
              placeholder="Ex.: Alice, Miguel…"
              maxLength={20}
              className="input-kid mt-1.5 w-full px-4 py-3 text-lg font-extrabold"
            />
            <label className="mt-4 block text-sm font-extrabold text-inksoft">Escolha um avatar</label>
            <div className="mt-1.5 grid grid-cols-6 gap-1.5">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => { sfxPop(); setAvatar(a); }}
                  className={`rounded-full border-[3px] p-1.5 text-2xl transition ${avatar === a ? "scale-110 border-tang bg-blush" : "border-transparent hover:border-ink/30"}`}
                  aria-label={`Avatar ${a}`}
                >
                  {a}
                </button>
              ))}
            </div>
            <label className="mt-4 block text-sm font-extrabold text-inksoft">Cor favorita</label>
            <div className="mt-1.5 flex gap-2.5">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => { sfxPop(); setColor(c); }}
                  className="h-9 w-9 rounded-full border-[3px] border-ink transition hover:scale-110"
                  style={{ background: c, boxShadow: color === c ? "0 0 0 4px #FFD23F" : undefined }}
                  aria-label={`Cor ${c}`}
                />
              ))}
            </div>
            {err && <p className="anim-shake mt-3 text-sm font-extrabold text-coraldeep">⚠️ {err}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => { sfxClick(); setShowReg(false); }} className="btn3d bg-paper px-5 py-2.5 font-extrabold">Cancelar</button>
              <button onClick={submitRegister} className="btn3d bg-tang px-5 py-2.5 font-extrabold text-paper">Criar aluno 🎉</button>
            </div>
          </div>
        </div>
      )}

      {/* modal: remover aluno */}
      {confirmDel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4" onClick={() => setConfirmDel(null)}>
          <div className="sticker anim-pop w-full max-w-sm p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <span className="text-4xl">{confirmDel.avatar}</span>
            <h2 className="font-display mt-2 text-xl font-semibold">Remover {confirmDel.name} da turma?</h2>
            <p className="mt-1 text-sm font-bold text-inksoft">Todo o progresso e as estrelas serão apagados. 😢</p>
            <div className="mt-5 flex justify-center gap-2">
              <button onClick={() => { sfxClick(); setConfirmDel(null); }} className="btn3d bg-paper px-5 py-2.5 font-extrabold">Cancelar</button>
              <button
                onClick={() => { sfxClick(); onDelete(confirmDel.id); setConfirmDel(null); }}
                className="btn3d bg-coral px-5 py-2.5 font-extrabold text-paper"
              >
                Remover
              </button>
            </div>
          </div>
        </div>
      )}

      {/* modal: zerar tudo */}
      {confirmClear && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4" onClick={() => setConfirmClear(false)}>
          <div className="sticker anim-pop w-full max-w-sm p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <span className="text-4xl">🧨</span>
            <h2 className="font-display mt-2 text-xl font-semibold">Apagar TODOS os alunos?</h2>
            <p className="mt-1 text-sm font-bold text-inksoft">Baixe um backup antes! Essa ação não pode ser desfeita.</p>
            <div className="mt-5 flex justify-center gap-2">
              <button onClick={() => { sfxClick(); setConfirmClear(false); }} className="btn3d bg-paper px-5 py-2.5 font-extrabold">Cancelar</button>
              <button
                onClick={() => { sfxClick(); onClearAll(); setConfirmClear(false); }}
                className="btn3d bg-coral px-5 py-2.5 font-extrabold text-paper"
              >
                Apagar tudo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
