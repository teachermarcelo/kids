export type OwlMood = "idle" | "happy" | "cheer" | "sad";

interface Props {
  mood?: OwlMood;
  size?: number;
  className?: string;
}

/** Pipo, a corujinha mascote — desenhada em SVG para reagir ao jogo. */
export default function Owl({ mood = "idle", size = 120, className = "" }: Props) {
  const cheer = mood === "cheer";
  const sad = mood === "sad";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Pipo, a coruja mascote"
    >
      {/* sombra */}
      <ellipse cx="100" cy="187" rx="50" ry="8" fill="#263049" opacity="0.1" />

      {/* asas */}
      {cheer ? (
        <>
          <ellipse cx="36" cy="86" rx="17" ry="33" fill="#E06B13" stroke="#263049" strokeWidth="6" transform="rotate(32 36 86)" />
          <ellipse cx="164" cy="86" rx="17" ry="33" fill="#E06B13" stroke="#263049" strokeWidth="6" transform="rotate(-32 164 86)" />
        </>
      ) : (
        <>
          <ellipse cx="38" cy="124" rx="16" ry="32" fill="#E06B13" stroke="#263049" strokeWidth="6" transform="rotate(16 38 124)" />
          <ellipse cx="162" cy="124" rx="16" ry="32" fill="#E06B13" stroke="#263049" strokeWidth="6" transform="rotate(-16 162 124)" />
        </>
      )}

      {/* pés */}
      <ellipse cx="84" cy="176" rx="11" ry="7" fill="#FFD23F" stroke="#263049" strokeWidth="5" />
      <ellipse cx="116" cy="176" rx="11" ry="7" fill="#FFD23F" stroke="#263049" strokeWidth="5" />

      {/* corpo */}
      <ellipse cx="100" cy="112" rx="68" ry="64" fill="#FF8A3D" stroke="#263049" strokeWidth="6" />
      {/* barriga */}
      <ellipse cx="100" cy="134" rx="42" ry="36" fill="#FFE3C4" stroke="#263049" strokeWidth="5" />

      {/* cap de formatura */}
      <path d="M100 4 L154 24 L100 44 L46 24 Z" fill="#263049" />
      <rect x="82" y="36" width="36" height="14" rx="6" fill="#3A466B" stroke="#263049" strokeWidth="4" />
      <line x1="154" y1="24" x2="160" y2="50" stroke="#263049" strokeWidth="4" strokeLinecap="round" />
      <circle cx="161" cy="55" r="6" fill="#FFD23F" stroke="#263049" strokeWidth="4" />

      {/* sobrancelhas */}
      {sad ? (
        <>
          <path d="M60 72 L88 79" stroke="#263049" strokeWidth="6" strokeLinecap="round" />
          <path d="M140 72 L112 79" stroke="#263049" strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M62 72 L86 68" stroke="#263049" strokeWidth="5" strokeLinecap="round" />
          <path d="M138 72 L114 68" stroke="#263049" strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      {/* olhos */}
      {cheer ? (
        <>
          <path d="M58 94 Q76 78 94 94" stroke="#263049" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M106 94 Q124 78 142 94" stroke="#263049" strokeWidth="7" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="76" cy="92" r="21" fill="#FDFEFF" stroke="#263049" strokeWidth="5" />
          <circle cx="124" cy="92" r="21" fill="#FDFEFF" stroke="#263049" strokeWidth="5" />
          <g className={sad ? "" : "owl-blink"}>
            <circle cx="76" cy={sad ? 98 : 93} r={sad ? 6.5 : 9} fill="#263049" />
            <circle cx="124" cy={sad ? 98 : 93} r={sad ? 6.5 : 9} fill="#263049" />
            <circle cx={73} cy={sad ? 96 : 90} r="3" fill="#FDFEFF" />
            <circle cx={121} cy={sad ? 96 : 90} r="3" fill="#FDFEFF" />
          </g>
        </>
      )}

      {/* bochechas */}
      <circle cx="60" cy="118" r="8" fill="#FF9EBB" opacity="0.75" />
      <circle cx="140" cy="118" r="8" fill="#FF9EBB" opacity="0.75" />

      {/* bico / boca */}
      {cheer ? (
        <>
          <path d="M100 96 L89 110 L111 110 Z" fill="#FFD23F" stroke="#263049" strokeWidth="5" strokeLinejoin="round" />
          <path d="M84 114 Q100 142 116 114 Q100 124 84 114 Z" fill="#D94848" stroke="#263049" strokeWidth="5" strokeLinejoin="round" />
        </>
      ) : (
        <path d="M100 100 L86 118 Q100 127 114 118 Z" fill="#FFD23F" stroke="#263049" strokeWidth="5" strokeLinejoin="round" />
      )}

      {/* gotinha de suor quando triste */}
      {sad && (
        <path
          d="M156 58 q10 15 0 23 q-10 -8 0 -23 Z"
          fill="#7CC7F5"
          stroke="#263049"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}

      {/* estrelinhas quando comemorando */}
      {cheer && (
        <g fill="#FFD23F" stroke="#263049" strokeWidth="3" strokeLinejoin="round">
          <path d="M30 52 l4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 Z" transform="scale(0.8) translate(4 -6)" />
          <path d="M172 44 l4 8 8 1 -6 6 2 8 -8 -4 -8 4 2 -8 -6 -6 8 -1 Z" transform="scale(0.9)" />
        </g>
      )}
    </svg>
  );
}
