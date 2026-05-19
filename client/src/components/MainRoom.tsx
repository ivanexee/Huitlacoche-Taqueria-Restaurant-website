// ============================================================
// MIDNIGHT VELVET LETTERS — Main Room
//
// Envelope states:
//   LOCKED     → future day, greyed out, lock icon, no interaction
//   PLAYABLE   → today's envelope, gold shimmer border, "Play to unlock"
//   UNLOCKED   → game beaten, full color, click to read letter
//   OPENED     → letter already read, dimmed + gold checkmark
//
// Design: Dark Romantic Stationery
// ============================================================

import React, { useState, useMemo, useCallback } from "react";
import { letters, envelopeVariants } from "@/lib/letters";
import { EnvelopeSVG } from "./EnvelopeSVG";
import { LetterModal } from "./LetterModal";
import { StarCatcherGame } from "./StarCatcherGame";
import { useDailyUnlock, formatCountdown } from "@/hooks/useDailyUnlock";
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

function generatePositions(): EnvelopePosition[] {
  const positions: EnvelopePosition[] = [];
  const cols = 6, rows = 5;
  const cellW = 100 / cols, cellH = 100 / rows;
  for (let i = 0; i < 30; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const jx = (Math.sin(i * 7.3) * 0.5 + 0.5) * cellW * 0.65;
    const jy = (Math.cos(i * 5.1) * 0.5 + 0.5) * cellH * 0.65;
    positions.push({
      id: i + 1,
      x: Math.min(Math.max(col * cellW + jx + cellW * 0.1, 1), 91),
      y: Math.min(Math.max(row * cellH + jy + cellH * 0.05, 1), 86),
      rot: Math.sin(i * 3.7) * 16,
      scale: 1.0 + Math.abs(Math.sin(i * 2.1)) * 0.22,
      zIndex: 10 + Math.floor(Math.abs(Math.sin(i * 4.2)) * 20),
      variant: i % envelopeVariants.length,
      delay: i * 55,
    });
  }
  return positions;
}

type EnvelopeState = "locked" | "playable" | "unlocked" | "opened";

export function MainRoom() {
  const { playableCount, unlockedIds, openedIds, msUntilNextPlayable, markUnlocked, markOpened } =
    useDailyUnlock();

  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [gameForId, setGameForId]           = useState<number | null>(null);
  const [hoveredId, setHoveredId]           = useState<number | null>(null);
  const [isVisible, setIsVisible]           = useState(false);
  const [justUnlockedId, setJustUnlockedId] = useState<number | null>(null);
  const positions = useMemo(generatePositions, []);

  React.useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const getState = useCallback((id: number): EnvelopeState => {
    if (openedIds.has(id))   return "opened";
    if (unlockedIds.has(id)) return "unlocked";
    if (id <= playableCount) return "playable";
    return "locked";
  }, [playableCount, unlockedIds, openedIds]);

  const handleEnvelopeClick = useCallback((id: number) => {
    const state = getState(id);
    if (state === "locked") return;
    if (state === "playable") { setGameForId(id); return; }
    // unlocked or opened → open letter
    const letter = letters.find((l) => l.id === id);
    if (letter) {
      setSelectedLetter(letter);
      markOpened(id);
    }
  }, [getState, markOpened]);

  const handleGameWin = useCallback(() => {
    if (gameForId === null) return;
    markUnlocked(gameForId);
    setJustUnlockedId(gameForId);
    setGameForId(null);
    // Auto-open the letter after a brief celebration delay
    setTimeout(() => {
      const letter = letters.find((l) => l.id === gameForId);
      if (letter) {
        setSelectedLetter(letter);
        markOpened(gameForId);
      }
      setJustUnlockedId(null);
    }, 1600);
  }, [gameForId, markUnlocked, markOpened]);

  const handleGameClose = useCallback(() => setGameForId(null), []);
  const handleLetterClose = useCallback(() => setSelectedLetter(null), []);

  const openedCount    = openedIds.size;
  const unlockedCount  = unlockedIds.size;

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
      {/* Dark overlay — lighter so envelopes are more visible */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "oklch(0.08 0.04 300 / 0.30)" }} />

      {/* ── Header ── */}
      <header
        className="sticky top-0 z-30 text-center py-4 px-4"
        style={{
          background: "linear-gradient(to bottom, oklch(0.08 0.04 300 / 0.96) 80%, transparent)",
          animation: isVisible ? "fade-in-up 0.8s cubic-bezier(0.23, 1, 0.32, 1) both" : "none",
        }}
      >
        <h1
          className="font-script text-shimmer"
          style={{ fontSize: "clamp(1.5rem, 5vw, 2.6rem)", letterSpacing: "0.02em" }}
        >
          For when you're wanting an escape
        </h1>

        <p
          className="font-body mt-1"
          style={{ fontSize: "clamp(0.7rem, 2vw, 0.85rem)", color: "oklch(0.75 0.10 290)", opacity: 0.85 }}
        >
          {openedCount === 30
            ? "You've read every letter. Come back whenever you need a reminder. ✦"
            : playableCount === 1 && unlockedCount === 0
            ? "Your first letter is waiting — play the mini-game to unlock it."
            : `${openedCount} read · ${unlockedCount - openedCount > 0 ? `${unlockedCount - openedCount} ready to read · ` : ""}${playableCount - unlockedCount > 0 ? `${playableCount - unlockedCount} ready to unlock · ` : ""}${30 - playableCount} still coming`}
        </p>

        {/* Progress bar */}
        <div
          className="mx-auto mt-2"
          style={{ width: "min(300px, 75vw)", height: 3, background: "oklch(0.22 0.07 300)", borderRadius: 2, overflow: "hidden" }}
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

        {/* Countdown to next playable */}
        {playableCount < 30 && msUntilNextPlayable > 0 && (
          <p
            className="font-body mt-2"
            style={{ fontSize: "0.7rem", color: "oklch(0.60 0.08 290)", opacity: 0.75 }}
          >
            Next letter unlocks in{" "}
            <span style={{ color: "#D4AF37", fontVariantNumeric: "tabular-nums" }}>
              {formatCountdown(msUntilNextPlayable)}
            </span>
          </p>
        )}
      </header>

      {/* ── Desktop: absolute scatter ── */}
      <div className="absolute inset-0 hidden md:block" style={{ top: "90px" }}>
        {positions.map((pos) => (
          <EnvelopeCard
            key={pos.id}
            pos={pos}
            state={getState(pos.id)}
            isHovered={hoveredId === pos.id}
            isVisible={isVisible}
            isJustUnlocked={justUnlockedId === pos.id}
            onClick={handleEnvelopeClick}
            onHover={setHoveredId}
            mode="absolute"
          />
        ))}
      </div>

      {/* ── Mobile: responsive grid ── */}
      <div className="relative md:hidden z-10 px-4 pb-10" style={{ paddingTop: "8px" }}>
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
              state={getState(pos.id)}
              isHovered={hoveredId === pos.id}
              isVisible={isVisible}
              isJustUnlocked={justUnlockedId === pos.id}
              onClick={handleEnvelopeClick}
              onHover={setHoveredId}
              mode="grid"
            />
          ))}
        </div>
      </div>

      {/* Ambient particles */}
      <AmbientParticles />

      {/* Mini-game overlay */}
      {gameForId !== null && (
        <StarCatcherGame
          envelopeNumber={gameForId}
          onWin={handleGameWin}
          onClose={handleGameClose}
        />
      )}

      {/* Letter modal */}
      {selectedLetter && (
        <LetterModal letter={selectedLetter} onClose={handleLetterClose} />
      )}
    </div>
  );
}

// ── Envelope card ────────────────────────────────────────────
interface EnvelopeCardProps {
  pos: EnvelopePosition;
  state: EnvelopeState;
  isHovered: boolean;
  isVisible: boolean;
  isJustUnlocked: boolean;
  onClick: (id: number) => void;
  onHover: (id: number | null) => void;
  mode: "absolute" | "grid";
}

function EnvelopeCard({ pos, state, isHovered, isVisible, isJustUnlocked, onClick, onHover, mode }: EnvelopeCardProps) {
  const variant = envelopeVariants[pos.variant];
  const letter  = letters[pos.id - 1];

  const isLocked   = state === "locked";
  const isPlayable = state === "playable";
  const isUnlocked = state === "unlocked";
  const isOpened   = state === "opened";

  // Tooltip text
  const tooltip = isLocked
    ? `Letter #${pos.id} — coming soon`
    : isPlayable
    ? `Play to unlock letter #${pos.id}`
    : isOpened
    ? `"${letter?.title}" — already read`
    : `Open letter #${pos.id}`;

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

  // Filter / opacity per state
  const filterStyle = isLocked
    ? "grayscale(0.9) brightness(0.35)"
    : isOpened
    ? "brightness(0.6) saturate(0.5)"
    : isHovered
    ? `drop-shadow(0 8px 20px ${variant.border}88) drop-shadow(0 0 15px ${variant.border}44)`
    : "drop-shadow(0 4px 8px oklch(0.08 0.04 300 / 0.6))";

  const envW = mode === "grid" ? 100 : 120;
  const envH = mode === "grid" ? 75 : 90;

  return (
    <div
      style={{ ...absoluteStyle, ...gridStyle }}
      className={isLocked ? "cursor-default" : "cursor-pointer"}
      onClick={() => !isLocked && onClick(pos.id)}
      onMouseEnter={() => onHover(pos.id)}
      onMouseLeave={() => onHover(null)}
      onTouchStart={() => onHover(pos.id)}
      onTouchEnd={() => onHover(null)}
      title={tooltip}
    >
      <div
        style={{
          transform: mode === "absolute"
            ? `rotate(${pos.rot}deg) scale(${isHovered && !isLocked ? pos.scale * 1.12 : pos.scale}) translateY(${isHovered && !isLocked ? "-8px" : "0"})`
            : `rotate(${pos.rot * 0.5}deg) scale(${isHovered && !isLocked ? 1.1 : 1}) translateY(${isHovered && !isLocked ? "-4px" : "0"})`,
          transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease",
          filter: filterStyle,
          opacity: isVisible ? 1 : 0,
          animation: isJustUnlocked
            ? "pulse-glow 0.8s ease 3"
            : isVisible
            ? `fade-in-up 0.5s cubic-bezier(0.23, 1, 0.32, 1) ${pos.delay}ms both`
            : "none",
          position: "relative",
          display: "inline-block",
        }}
      >
        {/* Playable shimmer ring */}
        {isPlayable && (
          <div
            style={{
              position: "absolute",
              inset: -6,
              borderRadius: 8,
              border: "2px solid #D4AF37",
              animation: "pulse-glow 1.8s ease-in-out infinite",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />
        )}

        <EnvelopeSVG
          bodyColor={isLocked ? "#2a1040" : variant.body}
          flapColor={isLocked ? "#1e0830" : variant.flap}
          borderColor={isLocked ? "#3a2050" : variant.border}
          sealColor={isLocked ? "#3a2050" : variant.seal}
          width={envW}
          height={envH}
          variant={pos.variant}
          isOpen={isOpened}
        />

        {/* Lock icon */}
        {isLocked && (
          <div
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: mode === "grid" ? "1rem" : "1.2rem",
              opacity: 0.4,
              pointerEvents: "none",
            }}
          >
            🔒
          </div>
        )}

        {/* Play badge */}
        {isPlayable && isHovered && (
          <div
            className="absolute font-script text-center pointer-events-none"
            style={{
              bottom: mode === "grid" ? "-22px" : "-26px",
              left: "50%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              fontSize: "0.65rem",
              color: "#D4AF37",
              textShadow: "0 0 8px #D4AF37",
              animation: "fade-in-up 0.2s ease both",
            }}
          >
            ✦ play to unlock
          </div>
        )}

        {/* Tag on hover (unlocked/opened) */}
        {(isUnlocked || isOpened) && isHovered && letter && (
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
              animation: "fade-in-up 0.2s ease both",
            }}
          >
            {letter.tag}
          </div>
        )}

        {/* Opened checkmark */}
        {isOpened && (
          <div
            style={{
              position: "absolute", top: -5, right: -5,
              width: 16, height: 16, borderRadius: "50%",
              background: "#D4AF37",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.55rem", color: "oklch(0.11 0.055 300)", fontWeight: "bold",
              boxShadow: "0 0 8px #D4AF3788",
            }}
          >
            ✓
          </div>
        )}

        {/* Unlocked but unread badge */}
        {isUnlocked && (
          <div
            style={{
              position: "absolute", top: -5, right: -5,
              width: 16, height: 16, borderRadius: "50%",
              background: "oklch(0.72 0.18 350)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.55rem", color: "#fff",
              boxShadow: "0 0 8px oklch(0.72 0.18 350 / 70%)",
              animation: "text-pulse 2s ease infinite",
            }}
          >
            ✦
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
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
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
