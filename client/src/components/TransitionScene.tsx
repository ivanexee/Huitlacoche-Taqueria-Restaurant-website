// ============================================================
// MIDNIGHT VELVET LETTERS — Transition Scene
// All items spiral clockwise to center → golden burst → main
// Design: Dark Romantic Stationery
// ============================================================

import React, { useEffect, useState } from "react";

interface TransitionSceneProps {
  onComplete: () => void;
}

export function TransitionScene({ onComplete }: TransitionSceneProps) {
  const [phase, setPhase] = useState<"spiral" | "burst" | "fade">("spiral");

  // Sequence: spiral (1.2s) → burst (0.6s) → fade (0.8s) → complete
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("burst"), 1200);
    const t2 = setTimeout(() => setPhase("fade"), 1800);
    const t3 = setTimeout(() => onComplete(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: "oklch(0.11 0.055 300)",
        opacity: phase === "fade" ? 0 : 1,
        transition: phase === "fade" ? "opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1)" : "none",
      }}
    >
      {/* Spiral particles converging to center */}
      {phase === "spiral" && <SpiralParticles />}

      {/* Golden burst */}
      {(phase === "burst" || phase === "fade") && <GoldenBurst />}

      {/* Center glow */}
      <div
        style={{
          position: "absolute",
          width: phase === "burst" ? "300px" : "60px",
          height: phase === "burst" ? "300px" : "60px",
          borderRadius: "50%",
          background: "radial-gradient(circle, oklch(0.78 0.12 85 / 80%) 0%, oklch(0.72 0.18 350 / 40%) 50%, transparent 100%)",
          transition: "width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
          filter: "blur(8px)",
        }}
      />
    </div>
  );
}

function SpiralParticles() {
  const count = 40;
  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const radius = 30 + Math.random() * 45; // % of viewport
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * (radius * 0.6);
    const delay = (i / count) * 0.4;
    const isEnvelope = i % 3 === 0;
    const isRose = i % 3 === 1;
    const color = i % 2 === 0 ? "#D4AF37" : "#F2A7C3";

    return { id: i, x, y, delay, isEnvelope, isRose, color };
  });

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: "translate(-50%, -50%)",
            animation: `spiral-out 1.2s cubic-bezier(0.77, 0, 0.175, 1) ${p.delay}s both`,
            "--sx": `${p.x - 50}vw`,
            "--sy": `${p.y - 50}vh`,
          } as React.CSSProperties}
        >
          {p.isEnvelope ? (
            <div
              style={{
                width: 28,
                height: 21,
                background: p.color === "#D4AF37" ? "#6B2D8B" : "#8B2252",
                border: `1.5px solid ${p.color}`,
                borderRadius: 3,
                opacity: 0.9,
              }}
            />
          ) : p.isRose ? (
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${p.color}, ${p.color}88)`,
                boxShadow: `0 0 8px ${p.color}`,
              }}
            />
          ) : (
            <div
              style={{
                width: 6,
                height: 10,
                borderRadius: "50%",
                background: p.color,
                opacity: 0.8,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function GoldenBurst() {
  const rays = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    angle: (i / 24) * 360,
    length: 80 + Math.random() * 120,
    delay: (i / 24) * 0.1,
    color: i % 2 === 0 ? "#D4AF37" : "#F2A7C3",
  }));

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {rays.map((ray) => (
        <div
          key={ray.id}
          style={{
            position: "absolute",
            width: 2,
            height: ray.length,
            background: `linear-gradient(to top, ${ray.color}, transparent)`,
            transformOrigin: "bottom center",
            transform: `rotate(${ray.angle}deg) translateY(-${ray.length / 2}px)`,
            animation: `fade-in-up 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${ray.delay}s both`,
            opacity: 0.7,
            filter: `blur(1px)`,
          }}
        />
      ))}
    </div>
  );
}
