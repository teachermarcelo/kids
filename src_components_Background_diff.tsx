--- src/components/Background.tsx (原始)


+++ src/components/Background.tsx (修改后)
const LETTERS = [
  { ch: "A", top: "12%", left: "6%", color: "#FF8A3D", size: "2.6rem", delay: "0s" },
  { ch: "B", top: "30%", left: "88%", color: "#2E9BE8", size: "2.2rem", delay: "0.7s" },
  { ch: "C", top: "64%", left: "4%", color: "#21B573", size: "2rem", delay: "1.2s" },
  { ch: "W", top: "18%", left: "70%", color: "#FF6B6B", size: "1.9rem", delay: "0.4s" },
  { ch: "X", top: "78%", left: "92%", color: "#9B5DE5", size: "2.3rem", delay: "1.6s" },
  { ch: "Y", top: "52%", left: "95%", color: "#F0A800", size: "1.8rem", delay: "0.9s" },
  { ch: "Z", top: "8%", left: "38%", color: "#2E9BE8", size: "1.7rem", delay: "1.9s" },
];

const CLOUDS = [
  { top: "9%", dur: "75s", delay: "-20s", scale: 1 },
  { top: "22%", dur: "105s", delay: "-60s", scale: 0.72 },
  { top: "44%", dur: "90s", delay: "-35s", scale: 0.88 },
  { top: "60%", dur: "120s", delay: "-80s", scale: 0.6 },
];

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* sun */}
      <svg
        className="absolute -top-10 -right-10 h-44 w-44 opacity-90 sm:h-56 sm:w-56"
        viewBox="0 0 200 200"
      >
        <g className="anim-spin-slow">
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            const x1 = 100 + Math.cos(a) * 62;
            const y1 = 100 + Math.sin(a) * 62;
            const x2 = 100 + Math.cos(a) * 84;
            const y2 = 100 + Math.sin(a) * 84;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#FFD23F"
                strokeWidth="10"
                strokeLinecap="round"
              />
            );
          })}
        </g>
        <circle cx="100" cy="100" r="52" fill="#FFD23F" stroke="#F0A800" strokeWidth="5" />
        <circle cx="84" cy="94" r="5" fill="#263049" />
        <circle cx="116" cy="94" r="5" fill="#263049" />
        <path d="M84 112 Q100 124 116 112" stroke="#263049" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="74" cy="106" r="6" fill="#FFB3BA" opacity="0.8" />
        <circle cx="126" cy="106" r="6" fill="#FFB3BA" opacity="0.8" />
      </svg>

      {/* clouds */}
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className="cloud anim-drift"
          style={{
            top: c.top,
            animationDuration: c.dur,
            animationDelay: c.delay,
            transform: `scale(${c.scale})`,
          }}
        />
      ))}

      {/* floating letters */}
      {LETTERS.map((l, i) => (
        <span
          key={i}
          className="letter-float anim-floaty absolute opacity-45"
          style={{ top: l.top, left: l.left, color: l.color, fontSize: l.size, animationDelay: l.delay }}
        >
          {l.ch}
        </span>
      ))}

      {/* hills + flowers */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 190" preserveAspectRatio="none" style={{ height: "170px" }}>
        <path d="M0 120 Q 320 20 720 90 T 1440 70 L 1440 190 L 0 190 Z" fill="#9BE07F" />
        <path d="M0 160 Q 420 80 860 140 T 1440 120 L 1440 190 L 0 190 Z" fill="#6BCB57" />
      </svg>
      <span className="anim-floaty absolute bottom-6 left-[8%] text-2xl" style={{ animationDelay: "0.3s" }}>🌼</span>
      <span className="anim-floaty absolute bottom-3 left-[22%] text-xl" style={{ animationDelay: "1.1s" }}>🌷</span>
      <span className="anim-floaty absolute bottom-8 right-[12%] text-2xl" style={{ animationDelay: "0.6s" }}>🌻</span>
      <span className="anim-floaty absolute bottom-4 right-[28%] text-xl" style={{ animationDelay: "1.5s" }}>🍄</span>
    </div>
  );
}
