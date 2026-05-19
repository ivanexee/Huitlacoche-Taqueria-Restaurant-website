// ============================================================
// MIDNIGHT VELVET LETTERS — Home Page
// Orchestrates: IntroScene → TransitionScene → MainRoom
// Design: Dark Romantic Stationery
// ============================================================

import React, { useState, useCallback } from "react";
import { IntroScene } from "@/components/IntroScene";
import { TransitionScene } from "@/components/TransitionScene";
import { MainRoom } from "@/components/MainRoom";

type AppPhase = "intro" | "transition" | "main";

export default function Home() {
  const [phase, setPhase] = useState<AppPhase>("intro");

  const handleIntroTransition = useCallback((_positions: { x: number; y: number }[]) => {
    setPhase("transition");
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setPhase("main");
  }, []);

  return (
    <div
      className="fixed inset-0"
      style={{ background: "oklch(0.11 0.055 300)", fontFamily: "'Lora', Georgia, serif" }}
    >
      {/* Intro — falling envelopes & roses */}
      {phase === "intro" && (
        <IntroScene onTransition={handleIntroTransition} />
      )}

      {/* Transition — spiral to center */}
      {phase === "transition" && (
        <TransitionScene onComplete={handleTransitionComplete} />
      )}

      {/* Main room — 30 envelopes */}
      {phase === "main" && (
        <MainRoom />
      )}
    </div>
  );
}
