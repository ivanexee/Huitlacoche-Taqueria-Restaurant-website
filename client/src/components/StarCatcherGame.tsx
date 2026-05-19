// ============================================================
// MIDNIGHT VELVET LETTERS — Star Catcher Mini-Game
//
// Gameplay:
//   - Stars (and a few roses) drift down the screen.
//   - Player must tap/click GOAL stars before TIME runs out.
//   - Stars vary in speed and size — medium difficulty.
//   - Catching a star: +1 score, burst animation.
//   - Missing a star (exits bottom): no penalty, just gone.
//   - Win  → onWin() callback, golden burst celebration.
//   - Lose → retry button, encouraging message.
// ============================================================

import React, { useEffect, useRef, useState, useCallback } from "react";

interface StarCatcherGameProps {
  envelopeNumber: number;
  onWin: () => void;
  onClose: () => void;
}

interface FallingStar {
  id: number;
  x: number;        // % from left
  y: number;        // % from top (current)
  speed: number;    // % per frame
  size: number;     // px
  type: "star" | "rose" | "petal";
  color: string;
  rotation: number;
  rotSpeed: number;
  caught: boolean;
  burst: boolean;
  opacity: number;
}

const GOAL        = 10;   // stars to catch
const TIME_LIMIT  = 25;   // seconds
const SPAWN_RATE  = 900;  // ms between spawns
const STAR_COLORS = ["#D4AF37", "#F2A7C3", "#C4A8E0", "#FFD700", "#E8A0BF"];

let nextId = 0;

function makeStar(): FallingStar {
  const type = Math.random() < 0.70 ? "star" : Math.random() < 0.6 ? "rose" : "petal";
  return {
    id: nextId++,
    x: 5 + Math.random() * 90,
    y: -8,
    speed: 0.18 + Math.random() * 0.28,   // % per 16ms frame
    size: type === "star" ? 28 + Math.random() * 22 : 20 + Math.random() * 16,
    type,
    color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 4,
    caught: false,
    burst: false,
    opacity: 1,
  };
}

// ── SVG shapes ────────────────────────────────────────────
function StarShape({ size, color }: { size: number; color: string }) {
  const s = size;
  const pts = Array.from({ length: 5 }, (_, i) => {
    const outer = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const inner = outer + Math.PI / 5;
    const ox = Math.cos(outer) * (s / 2);
    const oy = Math.sin(outer) * (s / 2);
    const ix = Math.cos(inner) * (s / 4);
    const iy = Math.sin(inner) * (s / 4);
    return `${ox},${oy} ${ix},${iy}`;
  }).join(" ");
  return (
    <svg width={s} height={s} viewBox={`${-s/2} ${-s/2} ${s} ${s}`} style={{ overflow: "visible" }}>
      <polygon points={pts} fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  );
}

function RoseShape({ size, color }: { size: number; color: string }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.75" transform="rotate(-20 16 16)" />
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.75" transform="rotate(40 16 16)" />
      <ellipse cx="16" cy="16" rx="9" ry="7" fill={color} opacity="0.75" transform="rotate(100 16 16)" />
      <ellipse cx="16" cy="16" rx="6" ry="5" fill={color} opacity="0.9" transform="rotate(10 16 16)" />
      <ellipse cx="16" cy="16" rx="6" ry="5" fill={color} opacity="0.9" transform="rotate(70 16 16)" />
      <circle cx="16" cy="16" r="4" fill={color} />
      <circle cx="16" cy="16" r="2" fill="#A83050" opacity="0.8" />
    </svg>
  );
}

function PetalShape({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28">
      <ellipse cx="10" cy="14" rx="8" ry="13" fill={color} opacity="0.8" />
    </svg>
  );
}

// ── Burst particles ───────────────────────────────────────
function BurstEffect({ x, y, color }: { x: number; y: number; color: string }) {
  const particles = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const dist = 30 + Math.random() * 30;
    return { dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist };
  });
  return (
    <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, pointerEvents: "none", zIndex: 20 }}>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 6, height: 6,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 8px ${color}`,
            animation: "burst-particle 0.5s ease-out forwards",
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

// ── Main game ─────────────────────────────────────────────
export function StarCatcherGame({ envelopeNumber, onWin, onClose }: StarCatcherGameProps) {
  const [stars, setStars]           = useState<FallingStar[]>([]);
  const [score, setScore]           = useState(0);
  const [timeLeft, setTimeLeft]     = useState(TIME_LIMIT);
  const [phase, setPhase]           = useState<"playing" | "won" | "lost">("playing");
  const [bursts, setBursts]         = useState<{ id: number; x: number; y: number; color: string }[]>([]);
  const [showIntro, setShowIntro]   = useState(true);
  const frameRef  = useRef<number>(0);
  const spawnRef  = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const timerRef  = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const scoreRef  = useRef(0);
  const phaseRef  = useRef<"playing" | "won" | "lost">("playing");

  // Keep refs in sync
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  const startGame = useCallback(() => {
    setShowIntro(false);
    setStars([]);
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setPhase("playing");
    setBursts([]);
    scoreRef.current = 0;
    phaseRef.current = "playing";
  }, []);

  // Spawn stars
  useEffect(() => {
    if (showIntro || phase !== "playing") return;
    spawnRef.current = setInterval(() => {
      setStars((prev) => [...prev, makeStar()]);
    }, SPAWN_RATE);
    return () => clearInterval(spawnRef.current);
  }, [showIntro, phase]);

  // Countdown timer
  useEffect(() => {
    if (showIntro || phase !== "playing") return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (phaseRef.current === "playing") setPhase("lost");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [showIntro, phase]);

  // Animation loop — move stars down
  useEffect(() => {
    if (showIntro || phase !== "playing") return;
    const animate = () => {
      setStars((prev) =>
        prev
          .map((s) => ({
            ...s,
            y: s.y + s.speed,
            rotation: s.rotation + s.rotSpeed,
            opacity: s.burst ? Math.max(0, s.opacity - 0.12) : 1,
          }))
          .filter((s) => s.y < 110 && !(s.burst && s.opacity <= 0))
      );
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [showIntro, phase]);

  const catchStar = useCallback((star: FallingStar) => {
    if (star.caught || phaseRef.current !== "playing") return;

    // Mark caught
    setStars((prev) => prev.map((s) => s.id === star.id ? { ...s, caught: true, burst: true } : s));

    // Add burst
    setBursts((prev) => [...prev, { id: star.id, x: star.x, y: star.y, color: star.color }]);
    setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== star.id)), 600);

    const newScore = scoreRef.current + 1;
    scoreRef.current = newScore;
    setScore(newScore);

    if (newScore >= GOAL) {
      clearInterval(spawnRef.current);
      clearInterval(timerRef.current);
      cancelAnimationFrame(frameRef.current);
      phaseRef.current = "won";
      setPhase("won");
      setTimeout(() => onWin(), 1400);
    }
  }, [onWin]);

  const timerPct = (timeLeft / TIME_LIMIT) * 100;
  const timerColor = timeLeft > 10 ? "#D4AF37" : timeLeft > 5 ? "#F2A7C3" : "#FF6B6B";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "oklch(0.09 0.05 300 / 0.97)",
        backdropFilter: "blur(12px)",
        animation: "fade-in-up 0.4s cubic-bezier(0.23, 1, 0.32, 1) both",
      }}
    >
      {/* ── Intro screen ── */}
      {showIntro && (
        <div className="text-center px-6 max-w-md" style={{ animation: "fade-in-up 0.5s ease both" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>✦</div>
          <h2
            className="font-script"
            style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)", color: "#D4AF37",
              textShadow: "0 0 20px #D4AF3788" }}
          >
            Unlock Letter #{envelopeNumber}
          </h2>
          <p
            className="font-body mt-4"
            style={{ fontSize: "clamp(0.85rem, 2.5vw, 1rem)", color: "oklch(0.82 0.08 290)", lineHeight: 1.7 }}
          >
            Catch <strong style={{ color: "#D4AF37" }}>{GOAL} falling stars</strong> before the
            timer runs out and your letter will unseal itself just for you.
          </p>
          <p className="font-body mt-2" style={{ fontSize: "0.8rem", color: "oklch(0.65 0.06 290)", opacity: 0.8 }}>
            You have {TIME_LIMIT} seconds. Tap or click each star to catch it.
          </p>
          <button
            onClick={startGame}
            className="mt-8 font-script"
            style={{
              padding: "0.75rem 2.5rem",
              background: "linear-gradient(135deg, oklch(0.45 0.18 300), oklch(0.35 0.15 300))",
              border: "1.5px solid #D4AF37",
              borderRadius: "50px",
              color: "#D4AF37",
              fontSize: "1.2rem",
              boxShadow: "0 0 20px oklch(0.45 0.18 300 / 50%)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = "scale(1)"; }}
          >
            I'm ready ✦
          </button>
          <button
            onClick={onClose}
            className="block mx-auto mt-4 font-body"
            style={{ fontSize: "0.75rem", color: "oklch(0.55 0.06 290)", background: "none", border: "none", opacity: 0.7 }}
          >
            maybe later
          </button>
        </div>
      )}

      {/* ── Game screen ── */}
      {!showIntro && phase === "playing" && (
        <div className="absolute inset-0" style={{ userSelect: "none" }}>
          {/* HUD */}
          <div
            className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-3"
            style={{ background: "oklch(0.08 0.04 300 / 0.85)" }}
          >
            {/* Score */}
            <div className="text-center">
              <div className="font-script" style={{ fontSize: "1.5rem", color: "#D4AF37", lineHeight: 1 }}>
                {score}<span style={{ fontSize: "0.9rem", opacity: 0.7 }}>/{GOAL}</span>
              </div>
              <div className="font-body" style={{ fontSize: "0.65rem", color: "oklch(0.65 0.06 290)" }}>caught</div>
            </div>

            {/* Timer bar */}
            <div style={{ flex: 1, margin: "0 1.5rem" }}>
              <div style={{ height: 6, background: "oklch(0.22 0.07 300)", borderRadius: 3, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${timerPct}%`,
                    background: `linear-gradient(90deg, ${timerColor}, ${timerColor}aa)`,
                    borderRadius: 3,
                    transition: "width 1s linear, background 0.5s",
                    boxShadow: `0 0 8px ${timerColor}88`,
                  }}
                />
              </div>
              <div className="text-center font-body mt-1" style={{ fontSize: "0.7rem", color: timerColor }}>
                {timeLeft}s
              </div>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="font-body"
              style={{ fontSize: "0.75rem", color: "oklch(0.55 0.06 290)", background: "none", border: "none", opacity: 0.7 }}
            >
              ✕
            </button>
          </div>

          {/* Stars */}
          {stars.filter((s) => !s.caught || s.burst).map((star) => (
            <div
              key={star.id}
              onClick={() => catchStar(star)}
              style={{
                position: "absolute",
                left: `${star.x}%`,
                top: `${star.y}%`,
                transform: `translate(-50%, -50%) rotate(${star.rotation}deg)`,
                cursor: "pointer",
                opacity: star.opacity,
                zIndex: 10,
                transition: star.burst ? "opacity 0.1s" : "none",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              {star.type === "star"  && <StarShape  size={star.size} color={star.color} />}
              {star.type === "rose"  && <RoseShape  size={star.size} color={star.color} />}
              {star.type === "petal" && <PetalShape size={star.size} color={star.color} />}
            </div>
          ))}

          {/* Burst effects */}
          {bursts.map((b) => <BurstEffect key={b.id} x={b.x} y={b.y} color={b.color} />)}

          {/* Ambient instruction */}
          <div
            className="absolute bottom-6 left-0 right-0 text-center font-body pointer-events-none"
            style={{ fontSize: "0.75rem", color: "oklch(0.55 0.06 290)", opacity: 0.6 }}
          >
            tap the stars ✦
          </div>
        </div>
      )}

      {/* ── Won screen ── */}
      {phase === "won" && (
        <div className="text-center px-6 max-w-sm" style={{ animation: "fade-in-up 0.6s ease both" }}>
          <div style={{ fontSize: "4rem", animation: "text-pulse 1s ease infinite" }}>✦</div>
          <h2
            className="font-script mt-2"
            style={{ fontSize: "clamp(1.8rem, 5vw, 2.4rem)", color: "#D4AF37",
              textShadow: "0 0 30px #D4AF37aa" }}
          >
            You did it!
          </h2>
          <p className="font-body mt-3" style={{ fontSize: "0.95rem", color: "oklch(0.82 0.08 290)", lineHeight: 1.7 }}>
            Your letter is unsealing itself…
          </p>
          <WinParticles />
        </div>
      )}

      {/* ── Lost screen ── */}
      {phase === "lost" && (
        <div className="text-center px-6 max-w-sm" style={{ animation: "fade-in-up 0.5s ease both" }}>
          <div style={{ fontSize: "3rem" }}>🌸</div>
          <h2
            className="font-script mt-2"
            style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", color: "#F2A7C3" }}
          >
            So close!
          </h2>
          <p className="font-body mt-3" style={{ fontSize: "0.9rem", color: "oklch(0.75 0.08 290)", lineHeight: 1.7 }}>
            You caught <strong style={{ color: "#D4AF37" }}>{score}</strong> out of {GOAL} stars.
            <br />The letter is still waiting for you — give it another try.
          </p>
          <div className="flex gap-3 justify-center mt-6">
            <button
              onClick={startGame}
              className="font-script"
              style={{
                padding: "0.65rem 2rem",
                background: "linear-gradient(135deg, oklch(0.45 0.18 300), oklch(0.35 0.15 300))",
                border: "1.5px solid #D4AF37",
                borderRadius: "50px",
                color: "#D4AF37",
                fontSize: "1.1rem",
                boxShadow: "0 0 15px oklch(0.45 0.18 300 / 40%)",
              }}
            >
              Try again ✦
            </button>
            <button
              onClick={onClose}
              className="font-body"
              style={{
                padding: "0.65rem 1.5rem",
                background: "none",
                border: "1px solid oklch(0.35 0.08 290)",
                borderRadius: "50px",
                color: "oklch(0.65 0.06 290)",
                fontSize: "0.85rem",
              }}
            >
              later
            </button>
          </div>
        </div>
      )}

      {/* Burst CSS */}
      <style>{`
        @keyframes burst-particle {
          0%   { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── Win celebration particles ─────────────────────────────
function WinParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    angle: (i / 20) * 360,
    color: i % 2 === 0 ? "#D4AF37" : "#F2A7C3",
    dist: 60 + Math.random() * 80,
    delay: Math.random() * 0.3,
  }));
  return (
    <div style={{ position: "relative", height: 0 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: p.color,
            boxShadow: `0 0 10px ${p.color}`,
            animation: `burst-particle 1s ease-out ${p.delay}s both`,
            "--dx": `${Math.cos((p.angle * Math.PI) / 180) * p.dist}px`,
            "--dy": `${Math.sin((p.angle * Math.PI) / 180) * p.dist}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
