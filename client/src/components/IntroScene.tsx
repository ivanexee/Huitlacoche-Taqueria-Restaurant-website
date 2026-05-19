// ============================================================
// MIDNIGHT VELVET LETTERS — Intro Scene (v2)
//
// Behaviour:
//   - Items fall infinitely, looping back from the top.
//   - After ~5s the center CTA envelope appears (items keep falling).
//   - On CTA click: galaxy suck-in — every item spirals inward
//     toward the center envelope, forming a disc/universe shape,
//     then collapses into a golden burst, then the page cross-fades
//     to the main room (no hard black-out).
// ============================================================

import React, { useEffect, useRef, useState, useCallback } from "react";
import { EnvelopeSVG, RoseSVG, PetalSVG } from "./EnvelopeSVG";

// ── Types ────────────────────────────────────────────────────
interface FallingItem {
  id: number;
  type: "envelope" | "rose" | "petal";
  x: number;           // % from left
  startY: number;      // % — stagger initial position (negative = above screen)
  speed: number;       // % per second
  size: number;
  rotStart: number;
  rotSpeed: number;    // deg/s
  sway: number;        // px drift
  variant: number;
  color?: string;
}

interface LiveItem extends FallingItem {
  y: number;
  rot: number;
}

interface IntroSceneProps {
  onTransition: (positions: { x: number; y: number }[]) => void;
}

// ── Constants ────────────────────────────────────────────────
const ENVELOPE_COLORS = [
  { body: "#6B2D8B", flap: "#5C1A7A", border: "#D4AF37", seal: "#D4AF37" },
  { body: "#8B2252", flap: "#7A1A45", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#5C1A7A", flap: "#4A1060", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#4A1060", flap: "#3A0850", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#7A1A6B", flap: "#6A0A5B", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#3D1070", flap: "#2D0060", border: "#F2A7C3", seal: "#D4AF37" },
];
const ROSE_COLORS = ["#F2A7C3", "#E8809A", "#D4607A", "#F5C6D8", "#C4A8E0"];

// ── Item factory ─────────────────────────────────────────────
let _id = 0;
function makeItem(type: FallingItem["type"]): FallingItem {
  return {
    id: _id++,
    type,
    x: 2 + Math.random() * 96,
    startY: -(10 + Math.random() * 120),  // start above screen
    speed: 8 + Math.random() * 12,        // %/s — varied pace
    size: type === "envelope" ? 70 + Math.random() * 50 : type === "rose" ? 24 + Math.random() * 20 : 14 + Math.random() * 14,
    rotStart: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 90,
    sway: -20 + Math.random() * 40,
    variant: Math.floor(Math.random() * 6),
    color: type !== "envelope" ? ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)] : undefined,
  };
}

function makeInitialItems(): FallingItem[] {
  const items: FallingItem[] = [];
  for (let i = 0; i < 22; i++) items.push(makeItem("envelope"));
  for (let i = 0; i < 18; i++) items.push(makeItem("rose"));
  for (let i = 0; i < 12; i++) items.push(makeItem("petal"));
  // Spread items across the ENTIRE screen height from the start
  // so the screen looks full immediately on load
  items.forEach((item, i) => {
    // Distribute from -20% (just above) to 100% (bottom of screen)
    item.startY = -20 + (i / items.length) * 130;
    // Also randomise x more aggressively for full coverage
    item.x = (i % 10) * 10 + Math.random() * 8;
  });
  return items;
}

// ── Main component ───────────────────────────────────────────
export function IntroScene({ onTransition }: IntroSceneProps) {
  const [liveItems, setLiveItems] = useState<LiveItem[]>(() =>
    makeInitialItems().map((item) => ({ ...item, y: item.startY, rot: item.rotStart }))
  );
  const [showCTA, setShowCTA]             = useState(false);
  const [ctaGlow, setCtaGlow]             = useState(false);
  const [phase, setPhase]                 = useState<"falling" | "sucking" | "burst" | "fadein">("falling");
  const [suckProgress, setSuckProgress]   = useState(0);  // 0→1
  const [burstScale, setBurstScale]       = useState(0);
  const [fadeOut, setFadeOut]             = useState(false);

  const frameRef      = useRef<number>(0);
  const lastTimeRef   = useRef<number>(0);
  const phaseRef      = useRef<"falling" | "sucking" | "burst" | "fadein">("falling");
  const suckStartRef  = useRef<number>(0);
  const SUCK_DURATION = 2200; // ms

  // Keep phaseRef in sync
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // ── Animation loop ──────────────────────────────────────────
  useEffect(() => {
    const animate = (ts: number) => {
      const dt = lastTimeRef.current ? Math.min((ts - lastTimeRef.current) / 1000, 0.05) : 0.016;
      lastTimeRef.current = ts;

      if (phaseRef.current === "falling") {
        setLiveItems((prev) =>
          prev.map((item) => {
            let ny = item.y + item.speed * dt;
            let nr = item.rot + item.rotSpeed * dt;
            // Loop back to top when below screen
            if (ny > 115) {
              ny = -(10 + Math.random() * 20);
              return { ...item, y: ny, rot: nr, x: 2 + Math.random() * 96 };
            }
            return { ...item, y: ny, rot: nr };
          })
        );
      } else if (phaseRef.current === "sucking") {
        const elapsed = ts - suckStartRef.current;
        const t = Math.min(elapsed / SUCK_DURATION, 1);
        // Ease-in-out for the suck
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        setSuckProgress(eased);
        if (t >= 1) {
          phaseRef.current = "burst";
          setPhase("burst");
          setBurstScale(0);
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  // ── Show CTA after 5s ───────────────────────────────────────
  useEffect(() => {
    const t = setTimeout(() => {
      setShowCTA(true);
      setTimeout(() => setCtaGlow(true), 400);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  // ── Burst → fade-in sequence ────────────────────────────────
  useEffect(() => {
    if (phase !== "burst") return;
    // Burst grows
    let start = 0;
    const grow = (ts: number) => {
      if (!start) start = ts;
      const t = Math.min((ts - start) / 600, 1);
      setBurstScale(t);
      if (t < 1) requestAnimationFrame(grow);
      else {
        // Start fade-out overlay
        setFadeOut(true);
        setTimeout(() => {
          cancelAnimationFrame(frameRef.current);
          onTransition([]);
        }, 800);
      }
    };
    requestAnimationFrame(grow);
  }, [phase, onTransition]);

  // ── CTA click ───────────────────────────────────────────────
  const handleCTAClick = useCallback(() => {
    if (phase !== "falling") return;
    suckStartRef.current = performance.now();
    phaseRef.current = "sucking";
    setPhase("sucking");
  }, [phase]);

  const isSucking = phase === "sucking" || phase === "burst" || phase === "fadein";

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background: `url(https://d2xsxph8kpxj0f.cloudfront.net/310419663030255758/cTaR8KKtfZ3bWXfMKU6tze/intro-bg-MnUvowDZeVrkmfWWYKFhuT.webp) center/cover no-repeat`,
        backgroundColor: "oklch(0.11 0.055 300)",
      }}
    >
      {/* Depth overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, oklch(0.08 0.04 300 / 0.25), oklch(0.11 0.055 300 / 0.45))" }}
      />

      {/* ── Falling / sucking items ── */}
      {liveItems.map((item) => {
        const colors = item.type === "envelope" ? ENVELOPE_COLORS[item.variant % ENVELOPE_COLORS.length] : null;

        // During suck: interpolate toward center (50%, 50%)
        const displayX = isSucking
          ? item.x + (50 - item.x) * suckProgress
          : item.x;
        const displayY = isSucking
          ? item.y + (50 - item.y) * suckProgress
          : item.y;

        // Galaxy disc effect: items orbit outward then collapse
        const orbitAngle = (item.id * 137.5) % 360; // golden angle spread
        const orbitRadius = isSucking
          ? (1 - suckProgress) * 180 * Math.sin(suckProgress * Math.PI)
          : 0;
        const orbitX = Math.cos((orbitAngle * Math.PI) / 180) * orbitRadius;
        const orbitY = Math.sin((orbitAngle * Math.PI) / 180) * orbitRadius * 0.4; // flatten into disc

        const displayScale = isSucking ? 1 - suckProgress * 0.85 : 1;
        const displayRot   = isSucking ? item.rot + suckProgress * 720 : item.rot;
        const displayOpacity = isSucking ? 1 - suckProgress * 0.9 : 1;

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: `${displayX}%`,
              top: `${displayY}%`,
              transform: `translate(calc(-50% + ${orbitX}px), calc(-50% + ${orbitY}px)) rotate(${displayRot}deg) scale(${displayScale})`,
              opacity: displayOpacity,
              zIndex: 10,
              willChange: "transform, opacity",
              pointerEvents: "none",
            }}
          >
            {item.type === "envelope" && colors && (
              <EnvelopeSVG
                bodyColor={colors.body}
                flapColor={colors.flap}
                borderColor={colors.border}
                sealColor={colors.seal}
                width={item.size}
                height={item.size * 0.75}
                variant={item.variant}
              />
            )}
            {item.type === "rose" && <RoseSVG size={item.size} color={item.color} />}
            {item.type === "petal" && <PetalSVG size={item.size} color={item.color} />}
          </div>
        );
      })}

      {/* ── Center CTA envelope ── */}
      {showCTA && (
        <div
          className="absolute inset-0 flex items-center justify-center z-20"
          style={{ pointerEvents: isSucking ? "none" : "auto" }}
        >
          <div
            onClick={handleCTAClick}
            className="flex flex-col items-center gap-4 cursor-pointer group"
            style={{
              animation: "fade-in-up 0.9s cubic-bezier(0.23, 1, 0.32, 1) forwards",
              transform: isSucking ? `scale(${1 + suckProgress * 0.3})` : undefined,
              transition: "transform 0.1s linear",
            }}
          >
            {/* Glow ring */}
            <div
              className="relative"
              style={{
                animation: ctaGlow ? "pulse-glow 2s ease-in-out infinite" : "none",
                borderRadius: "12px",
                padding: "16px",
              }}
            >
              {/* Galaxy ring that appears during suck */}
              {isSucking && (
                <div
                  style={{
                    position: "absolute",
                    inset: -40,
                    borderRadius: "50%",
                    border: `2px solid #D4AF37`,
                    opacity: suckProgress * 0.8,
                    transform: `scale(${1 + suckProgress * 0.5}) rotateX(70deg)`,
                    boxShadow: `0 0 ${30 * suckProgress}px #D4AF37, inset 0 0 ${20 * suckProgress}px #D4AF3744`,
                    pointerEvents: "none",
                  }}
                />
              )}
              <EnvelopeSVG
                bodyColor="#8B2252"
                flapColor="#7A1A45"
                borderColor="#D4AF37"
                sealColor="#D4AF37"
                width={160}
                height={120}
                variant={1}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* CTA text */}
            {!isSucking && (
              <div className="text-center">
                <p
                  className="font-script text-gold"
                  style={{
                    fontSize: "clamp(1.4rem, 4vw, 2rem)",
                    animation: "text-pulse 2s ease-in-out infinite",
                    textShadow: "0 0 20px oklch(0.78 0.12 85 / 60%)",
                  }}
                >
                  Click on me ✦
                </p>
                <p
                  className="font-body text-lavender mt-1"
                  style={{ fontSize: "0.85rem", opacity: 0.7 }}
                >
                  Something is waiting for you
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Golden burst ── */}
      {phase === "burst" && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
        >
          <div
            style={{
              width: `${burstScale * 300}vmax`,
              height: `${burstScale * 300}vmax`,
              borderRadius: "50%",
              background: "radial-gradient(circle, oklch(0.92 0.12 85 / 90%) 0%, oklch(0.78 0.18 350 / 60%) 30%, transparent 70%)",
              transform: "translate(-50%, -50%)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transition: "none",
            }}
          />
        </div>
      )}

      {/* ── Fade-out overlay → smooth transition ── */}
      {fadeOut && (
        <div
          className="absolute inset-0 pointer-events-none z-40"
          style={{
            background: "oklch(0.11 0.055 300)",
            animation: "fade-in-cover 0.8s cubic-bezier(0.77, 0, 0.175, 1) forwards",
          }}
        />
      )}

      {/* Ambient particles */}
      <ParticleLayer />

      {/* Fade-in-cover keyframe */}
      <style>{`
        @keyframes fade-in-cover {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ── Ambient particle layer ──────────────────────────────────
function ParticleLayer() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2.5,
    delay: Math.random() * 6,
    duration: 4 + Math.random() * 6,
    color: Math.random() > 0.5 ? "#D4AF37" : "#F2A7C3",
  }));

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: p.color,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            opacity: 0.6,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
