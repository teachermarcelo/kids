import { useState, type ReactNode } from "react";
import Owl from "./Owl";

/* ---------- imagens geradas (com fallback para o mascote SVG) ---------- */

export const IMG_HERO =
  "https://image.qwenlm.ai/generated-images/78b0ef74-aea7-4925-9f39-7ff9a1e5225c/_result.png";
export const IMG_WIN =
  "https://image.qwenlm.ai/generated-images/a0de5ab2-8f27-45a9-8b75-8e09ac396fed/_result.png";

export function MascotImg({
  src,
  alt,
  className = "",
  mood = "cheer",
}: {
  src: string;
  alt: string;
  className?: string;
  mood?: "idle" | "happy" | "cheer" | "sad";
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Owl mood={mood} size={200} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      draggable={false}
    />
  );
}

/* ---------- ícones SVG próprios ---------- */

const ic = "inline-block shrink-0";

export function IconSpeaker({ size = 20, off = false }: { size?: number; off?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="#263049" strokeWidth="1.6" strokeLinejoin="round" />
      {off ? (
        <path d="M16 9l5 6m0-6-5 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <>
          <path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18.5 6.5a8 8 0 0 1 0 11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function IconBolt({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={ic}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="#FFD23F" stroke="#263049" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IconStar({ size = 18, filled = true }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={ic}>
      <path
        d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2Z"
        fill={filled ? "#FFD23F" : "rgba(38,48,73,0.12)"}
        stroke="#263049"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPlay({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={ic}>
      <path d="M7 4.5 19 12 7 19.5v-15Z" fill="currentColor" stroke="#263049" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArrowLeft({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M19 12H5m6-7-7 7 7 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconX({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="m4 12.5 5.5 5.5L20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconTrash({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v6m4-6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconDownload({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M12 3v11m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconUpload({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M12 14V3m0 0L8 7m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBook({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" fill="#7CC7F5" stroke="#263049" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M4 19a2 2 0 0 1 2-2h13" stroke="#263049" strokeWidth="1.8" />
      <path d="M9 7h6M9 10.5h4" stroke="#263049" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconMap({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={ic}>
      <path d="M12 21s-6.5-5.4-6.5-10a6.5 6.5 0 0 1 13 0c0 4.6-6.5 10-6.5 10Z" fill="#FF8A3D" stroke="#263049" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="10.6" r="2.4" fill="#FDFEFF" stroke="#263049" strokeWidth="1.6" />
    </svg>
  );
}

/* ---------- peças de progresso ---------- */

export function Stars({ n, size = 16, animate = false }: { n: number; size?: number; animate?: boolean }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className={animate && i < n ? "anim-star-pop" : ""} style={animate ? { animationDelay: `${0.25 + i * 0.28}s` } : undefined}>
          <IconStar size={size} filled={i < n} />
        </span>
      ))}
    </span>
  );
}

export function ProgressRing({
  pct,
  size = 120,
  stroke = 12,
  color = "#21B573",
  children,
}: {
  pct: number;
  size?: number;
  stroke?: number;
  color?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (Math.min(Math.max(pct, 0), 100) / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(38,48,73,0.12)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
          style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function Bar({ pct, color = "#21B573", h = 10 }: { pct: number; color?: string; h?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-full border-2 border-ink/80 bg-paper" style={{ height: h + 4 }}>
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${Math.min(Math.max(pct, 0), 100)}%`, background: color }}
      />
    </div>
  );
}
