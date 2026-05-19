// ============================================================
// MIDNIGHT VELVET LETTERS — Intro Scene
// Falling envelopes + roses rain, then center CTA envelope
// Design: Dark Romantic Stationery
// ============================================================

import React, { useEffect, useRef, useState, useCallback } from "react";
import { EnvelopeSVG, RoseSVG, PetalSVG } from "./EnvelopeSVG";

interface FallingItem {
  id: number;
  type: "envelope" | "rose" | "petal";
  x: number;          // % from left
  delay: number;      // ms
  duration: number;   // ms
  size: number;
  rotStart: number;
  rotEnd: number;
  sway: number;
  variant: number;
  color?: string;
}

interface IntroSceneProps {
  onTransition: (positions: { x: number; y: number }[]) => void;
}

const ENVELOPE_COLORS = [
  { body: "#6B2D8B", flap: "#5C1A7A", border: "#D4AF37", seal: "#D4AF37" },
  { body: "#8B2252", flap: "#7A1A45", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#5C1A7A", flap: "#4A1060", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#4A1060", flap: "#3A0850", border: "#F2A7C3", seal: "#D4AF37" },
  { body: "#7A1A6B", flap: "#6A0A5B", border: "#D4AF37", seal: "#F2A7C3" },
  { body: "#3D1070", flap: "#2D0060", border: "#F2A7C3", seal: "#D4AF37" },
];

const ROSE_COLORS = ["#F2A7C3", "#E8809A", "#D4607A", "#F5C6D8", "#C4A8E0"];

function generateItems(): FallingItem[] {
  const items: FallingItem[] = [];
  let id = 0;

  // 25 envelopes
  for (let i = 0; i < 25; i++) {
    items.push({
      id: id++,
      type: "envelope",
      x: 2 + Math.random() * 96,
      delay: Math.random() * 4500,
      duration: 4000 + Math.random() * 3000,
      size: 70 + Math.random() * 50,
      rotStart: -25 + Math.random() * 50,
      rotEnd: -35 + Math.random() * 70,
      sway: -15 + Math.random() * 30,
      variant: Math.floor(Math.random() * 6),
    });
  }

  // 20 roses
  for (let i = 0; i < 20; i++) {
    items.push({
      id: id++,
      type: "rose",
      x: 2 + Math.random() * 96,
      delay: Math.random() * 5000,
      duration: 3500 + Math.random() * 2500,
      size: 24 + Math.random() * 20,
      rotStart: 0,
      rotEnd: 360 + Math.random() * 360,
      sway: -10 + Math.random() * 20,
      variant: 0,
      color: ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)],
    });
  }

  // 15 petals
  for (let i = 0; i < 15; i++) {
    items.push({
      id: id++,
      type: "petal",
      x: 2 + Math.random() * 96,
      delay: Math.random() * 5500,
      duration: 3000 + Math.random() * 2000,
      size: 14 + Math.random() * 14,
      rotStart: Math.random() * 180,
      rotEnd: Math.random() * 720,
      sway: -20 + Math.random() * 40,
      variant: 0,
      color: ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)],
    });
  }

  return items;
}

export function IntroScene({ onTransition }: IntroSceneProps) {
  const [items] = useState<FallingItem[]>(generateItems);
  const [showCTA, setShowCTA] = useState(false);
  const [ctaGlow, setCtaGlow] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  // Show CTA envelope after rain fills the screen
  useEffect(() => {
    const maxDelay = Math.max(...items.map((i) => i.delay + i.duration));
    const timer = setTimeout(() => {
      setShowCTA(true);
      setTimeout(() => setCtaGlow(true), 300);
    }, Math.min(maxDelay * 0.6, 5500));
    return () => clearTimeout(timer);
  }, [items]);

  const handleCTAClick = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // Collect positions of all visible items for spiral
    const positions: { x: number; y: number }[] = [];
    itemRefs.current.forEach((el) => {
      const rect = el.getBoundingClientRect();
      positions.push({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    });

    onTransition(positions);
  }, [isTransitioning, onTransition]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden"
      style={{
        background: `url(https://d2xsxph8kpxj0f.cloudfront.net/310419663030255758/cTaR8KKtfZ3bWXfMKU6tze/intro-bg-MnUvowDZeVrkmfWWYKFhuT.webp) center/cover no-repeat`,
        backgroundColor: "oklch(0.11 0.055 300)",
      }}
    >
      {/* Overlay for depth */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, oklch(0.08 0.04 300 / 0.3), oklch(0.11 0.055 300 / 0.5))" }}
      />

      {/* Falling items */}
      {items.map((item) => (
        <FallingItemComponent
          key={item.id}
          item={item}
          ref={(el) => {
            if (el) itemRefs.current.set(item.id, el);
            else itemRefs.current.delete(item.id);
          }}
          isTransitioning={isTransitioning}
        />
      ))}

      {/* Center CTA envelope */}
      {showCTA && (
        <div
          className="absolute inset-0 flex items-center justify-center z-20"
          style={{ pointerEvents: isTransitioning ? "none" : "auto" }}
        >
          <div
            onClick={handleCTAClick}
            className="flex flex-col items-center gap-4 cursor-pointer group"
            style={{
              animation: isTransitioning
                ? "spiral-out 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards"
                : "fade-in-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards",
              "--sx": "0px",
              "--sy": "0px",
            } as React.CSSProperties}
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
          </div>
        </div>
      )}

      {/* Particle shimmer overlay */}
      <ParticleLayer />
    </div>
  );
}

// ── Individual falling item ─────────────────────────────────
interface FallingItemProps {
  item: FallingItem;
  isTransitioning: boolean;
}

const FallingItemComponent = React.forwardRef<HTMLDivElement, FallingItemProps>(
  ({ item, isTransitioning }, ref) => {
    const colors = item.type === "envelope" ? ENVELOPE_COLORS[item.variant % ENVELOPE_COLORS.length] : null;

    const style: React.CSSProperties = {
      position: "absolute",
      left: `${item.x}%`,
      top: "-120px",
      zIndex: 10,
      animation: isTransitioning
        ? `spiral-out 1.0s cubic-bezier(0.77, 0, 0.175, 1) ${Math.random() * 0.3}s forwards`
        : `float-down ${item.duration}ms linear ${item.delay}ms both`,
      "--rot-start": `${item.rotStart}deg`,
      "--rot-end": `${item.rotEnd}deg`,
      "--drift": `${item.sway}px`,
      "--sx": `calc(${item.x}vw - 50vw)`,
      "--sy": `calc(50vh - 50%)`,
    } as React.CSSProperties;

    return (
      <div ref={ref} style={style}>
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
        {item.type === "rose" && (
          <RoseSVG size={item.size} color={item.color} />
        )}
        {item.type === "petal" && (
          <PetalSVG size={item.size} color={item.color} />
        )}
      </div>
    );
  }
);

FallingItemComponent.displayName = "FallingItemComponent";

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
    <div className="absolute inset-0 pointer-events-none z-5">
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
