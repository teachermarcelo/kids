import { TOPICS, type Topic, type Word } from "../data/topics";

export type QType = "pt2en" | "en2pt" | "listen";

export interface Question {
  type: QType;
  word: Word;
  options: string[];
  answer: string;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TYPES: QType[] = ["pt2en", "en2pt", "listen"];

export function buildQuiz(topic: Topic): Question[] {
  const words = shuffle(topic.words).slice(0, 8);
  const order = shuffle([0, 1, 2, 0, 1, 2, 0, 1]); // type variety, shuffled

  return words.map((word, i) => {
    const type = TYPES[order[i % order.length]];
    const useEnglishOptions = type !== "en2pt";
    const correct = useEnglishOptions ? word.en : word.pt;

    // distractors from same topic first, then the whole library
    const localPool = topic.words.map((x) => (useEnglishOptions ? x.en : x.pt));
    const globalPool = TOPICS.filter((t) => t.level === topic.level)
      .concat(TOPICS)
      .map((x) => x.words)
      .flat()
      .map((x) => (useEnglishOptions ? x.en : x.pt));

    const seen = new Set<string>([correct]);
    const distractors: string[] = [];
    for (const p of [localPool, globalPool]) {
      for (const cand of shuffle(p)) {
        if (distractors.length >= 3) break;
        if (!seen.has(cand)) {
          seen.add(cand);
          distractors.push(cand);
        }
      }
      if (distractors.length >= 3) break;
    }

    return {
      type,
      word,
      options: shuffle([correct, ...distractors]),
      answer: correct,
    };
  });
}
