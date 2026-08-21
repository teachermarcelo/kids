const MUTE_KEY = "ekc.muted.v1";

let muted = false;
try {
  muted = localStorage.getItem(MUTE_KEY) === "1";
} catch {
  /* ignore */
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(m: boolean) {
  muted = m;
  try {
    localStorage.setItem(MUTE_KEY, m ? "1" : "0");
  } catch {
    /* ignore */
  }
}

let ctx: AudioContext | null = null;

function ac(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType = "sine",
  vol = 0.16
) {
  const c = ac();
  if (!c || muted) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, c.currentTime + start);
  g.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  osc.connect(g).connect(c.destination);
  osc.start(c.currentTime + start);
  osc.stop(c.currentTime + start + dur + 0.05);
}

export function sfxClick() {
  tone(620, 0, 0.09, "triangle", 0.1);
}

export function sfxCorrect() {
  tone(523.25, 0, 0.12, "triangle", 0.18);
  tone(659.25, 0.1, 0.12, "triangle", 0.18);
  tone(783.99, 0.2, 0.22, "triangle", 0.18);
}

export function sfxWrong() {
  tone(220, 0, 0.16, "sawtooth", 0.09);
  tone(174, 0.14, 0.22, "sawtooth", 0.09);
}

export function sfxWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((n, i) => tone(n, i * 0.12, 0.16, "triangle", 0.17));
}

export function sfxPop() {
  tone(880, 0, 0.07, "sine", 0.12);
}

/** Pronuncia um texto em inglês (voz do navegador). */
export function speak(text: string) {
  if (muted) return;
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.82;
    u.pitch = 1.08;
    const voices = window.speechSynthesis.getVoices();
    const en = voices.find((v) => v.lang?.toLowerCase().startsWith("en"));
    if (en) u.voice = en;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}
