// ============================================================
// MIDNIGHT VELVET LETTERS — Main Room
// 30 envelopes scattered on velvet desk, click to read
// Mobile: scrollable grid | Desktop: scattered layout
// Design: Dark Romantic Stationery
// ============================================================

import React, { useState, useMemo, useCallback } from "react";
import { letters, envelopeVariants } from "@/lib/letters";
import { EnvelopeSVG } from "./EnvelopeSVG";
import { LetterModal } from "./LetterModal";
import type { Letter } from "@/lib/letters";

interface EnvelopePosition {
  id: number;
  x: number;
  y: number;
  rot: number;
  scale: number;
  zIndex: number;
  variant: number;
  delay: number;
}

// Organic scatter for desktop
function generatePositions(): EnvelopePosition[] {
  const positions: EnvelopePosition[] = [];
  const cols = 6;
  const rows = 5;
  const cellW = 100 / cols;
  const cellH = 100 / rows;

  for (let i = 0; i < 30; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const jitterX = (Math.sin(i * 7.3) * 0.5 + 0.5) * cellW * 0.65;
    const jitterY = (Math.cos(i * 5.1) * 0.5 + 0.5) * cellH * 0.65;
    const x = col * cellW + jitterX + cellW * 0.1;
    const y = row * cellH + jitterY + cellH * 0.05;
    const rot = Math.sin(i * 3.7) * 16;
    const scale = 0.9 + Math.abs(Math.sin(i * 2.1)) * 0.18;

    positions.push({
      id: i + 1,
      x: Math.min(Math.max(x, 1), 91),
      y: Math.min(Math.max(y, 1), 86),
      rot,
      scale,
      zIndex: 10 + Math.floor(Math.abs(Math.sin(i * 4.2)) * 20),
      variant: i % envelopeVariants.length,
      delay: i * 55,
    });
  }
  return positions;
}

export function MainRoom() {
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [openedIds, setOpenedIds] = useState<Set<number>>(new Set());
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const positions = useMemo(generatePositions, []);

  React.useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleEnvelopeClick = useCallback((id: number) => {
    const letter = letters.find((l) => l.id === id);
    if (letter) {
      setSelectedLetter(letter);
      setOpenedIds((prev) => { const next = new Set(prev); next.add(id); return next; });
    }
  }, []);

  const handleClose = useCallback(() => setSelectedLetter(null), []);
  const openedCount = openedIds.size;

  return (
    <div
      className="fixed inset-0"
      style={{
        background: `url(https://d2xsxph8kpxj0f.cloudfront.net/310419663030255758/cTaR8KKtfZ3bWXfMKU6tze/desk-bg-T4VipqLUu3e9SHqkDh6bYH.webp) center/cover no-repeat`,
        backgroundColor: "oklch(0.11 0.055 300)",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "oklch(0.08 0.04 300 / 0.55)" }} />

      {/* Header */}
      <header
        className="sticky top-0 z-30 text-center py-4 px-4"
        style={{
          background: "linear-gradient(to bottom, oklch(0.08 0.04 300 / 0.95) 80%, transparent)",
          animation: isVisible ? "fade-in-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) both" : "none",
        }}
      >
        <h1
          className="font-script text-shimmer"
          style={{ fontSize: "clamp(1.5rem, 5vw, 2.6rem)", letterSpacing: "0.02em" }}
        >
          Letters For You
        </h1>
        <p
          className="font-body mt-1"
          style={{ fontSize: "clamp(0.7rem, 2vw, 0.85rem)", color: "oklch(0.75 0.10 290)", opacity: 0.85 }}
        >
          {openedCount === 0
            ? "30 letters, each one written just for you. Open one whenever you need it."
            : openedCount === 30
            ? "You've read every letter. Come back whenever you need a reminder. ✦"
            : `${openedCount} of 30 opened · ${30 - openedCount} still waiting for you`}
        </p>
        {/* Progress bar */}
        <div
          className="mx-auto mt-2"
          style={{ width: "min(280px, 75vw)", height: 3, background: "oklch(0.22 0.07 300)", borderRadius: 2, overflow: "hidden" }}
        >
          <div
            style={{
              height: "100%",
              width: `${(openedCount / 30) * 100}%`,
              background: "linear-gradient(90deg, oklch(0.72 0.18 350), oklch(0.78 0.12 85))",
              borderRadius: 2,
              transition: "width 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
        </div>
      </header>

      {/* ── Desktop: absolute scatter ── */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{ top: "90px" }}
      >
        {positions.map((pos) => (
          <EnvelopeCard
            key={pos.id}
            pos={pos}
            isOpened={openedIds.has(pos.id)}
            isHovered={hoveredId === pos.id}
            isVisible={isVisible}
            onClick={handleEnvelopeClick}
            onHover={setHoveredId}
            mode="absolute"
          />
        ))}
      </div>

      {/* ── Mobile: responsive grid ── */}
      <div
        className="relative md:hidden z-10 px-4 pb-10"
        style={{ paddingTop: "8px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "clamp(16px, 4vw, 28px)",
            justifyItems: "center",
          }}
        >
          {positions.map((pos) => (
            <EnvelopeCard
              key={pos.id}
              pos={pos}
              isOpened={openedIds.has(pos.id)}
              isHovered={hoveredId === pos.id}
              isVisible={isVisible}
              onClick={handleEnvelopeClick}
              onHover={setHoveredId}
              mode="grid"
            />
          ))}
        </div>
      </div>

      {/* Ambient particles */}
      <AmbientParticles />

      {/* Letter modal */}
      {selectedLetter && (
        <LetterModal letter={selectedLetter} onClose={handleClose} />
      )}
    </div>
  );
}

// ── Envelope card ────────────────────────────────────────────
interface EnvelopeCardProps {
  pos: EnvelopePosition;
  isOpened: boolean;
  isHovered: boolean;
  isVisible: boolean;
  onClick: (id: number) => void;
  onHover: (id: number | null) => void;
  mode: "absolute" | "grid";
}

function EnvelopeCard({ pos, isOpened, isHovered, isVisible, onClick, onHover, mode }: EnvelopeCardProps) {
  const variant = envelopeVariants[pos.variant];
  const letter = letters[pos.id - 1];

  const absoluteStyle: React.CSSProperties = mode === "absolute" ? {
    position: "absolute",
    left: `${pos.x}%`,
    top: `${pos.y}%`,
    zIndex: isHovered ? 100 : pos.zIndex,
  } : {};

  const gridStyle: React.CSSProperties = mode === "grid" ? {
    position: "relative",
    width: "100%",
    display: "flex",
    justifyContent: "center",
  } : {};

  return (
    <div
      style={{ ...absoluteStyle, ...gridStyle }}
      className="cursor-pointer group"
      onClick={() => onClick(pos.id)}
      onMouseEnter={() => onHover(pos.id)}
      onMouseLeave={() => onHover(null)}
      onTouchStart={() => onHover(pos.id)}
      onTouchEnd={() => onHover(null)}
      title={isOpened ? `"${letter?.title}" — already read` : "Click to open"}
    >
      <div
        style={{
          transform: mode === "absolute"
            ? `rotate(${pos.rot}deg) scale(${isHovered ? pos.scale * 1.12 : pos.scale}) translateY(${isHovered ? "-8px" : "0"})`
            : `rotate(${pos.rot * 0.5}deg) scale(${isHovered ? 1.1 : 1}) translateY(${isHovered ? "-4px" : "0"})`,
          transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease",
          filter: isHovered
            ? `drop-shadow(0 8px 20px ${variant.border}88) drop-shadow(0 0 15px ${variant.border}44)`
            : isOpened
            ? "brightness(0.65) saturate(0.5)"
            : "drop-shadow(0 4px 8px oklch(0.08 0.04 300 / 0.6))",
          opacity: isVisible ? 1 : 0,
          animation: isVisible
            ? `fade-in-up 0.5s cubic-bezier(0.23, 1, 0.32, 1) ${pos.delay}ms both`
            : "none",
          position: "relative",
          display: "inline-block",
        }}
      >
        <EnvelopeSVG
          bodyColor={variant.body}
          flapColor={variant.flap}
          borderColor={variant.border}
          sealColor={variant.seal}
          width={mode === "grid" ? 80 : 90}
          height={mode === "grid" ? 60 : 68}
          variant={pos.variant}
          isOpen={isOpened}
        />

        {/* Tag on hover */}
        {isHovered && letter && (
          <div
            className="absolute font-script text-center pointer-events-none"
            style={{
              bottom: mode === "grid" ? "-22px" : "-26px",
              left: "50%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              fontSize: "0.65rem",
              color: variant.border,
              textShadow: `0 0 8px ${variant.border}`,
              animation: "fade-in-up 0.2s cubic-bezier(0.23, 1, 0.32, 1) both",
            }}
          >
            {letter.tag}
          </div>
        )}

        {/* Opened checkmark */}
        {isOpened && (
          <div
            style={{
              position: "absolute",
              top: -5,
              right: -5,
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#D4AF37",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.55rem",
              color: "oklch(0.11 0.055 300)",
              fontWeight: "bold",
              boxShadow: "0 0 8px #D4AF3788",
            }}
          >
            ✓
          </div>
        )}
      </div>
    </div>
  );
}

// ── Ambient particles ────────────────────────────────────────
function AmbientParticles() {
  const particles = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 8,
      color: i % 3 === 0 ? "#D4AF37" : i % 3 === 1 ? "#F2A7C3" : "#C4A8E0",
    })),
    []
  );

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
            opacity: 0.45,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
