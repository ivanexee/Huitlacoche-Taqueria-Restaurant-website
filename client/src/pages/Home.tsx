// ============================================================
// MIDNIGHT VELVET LETTERS — Home Page
// Orchestrates: IntroScene → MainRoom (transition built-in)
// Design: Dark Romantic Stationery
// ============================================================

import React, { useState, useCallback } from "react";
import { IntroScene } from "@/components/IntroScene";
import { MainRoom } from "@/components/MainRoom";

type AppPhase = "intro" | "main";

export default function Home() {
  const [phase, setPhase]       = useState<AppPhase>("intro");
  const [mainVisible, setMainVisible] = useState(false);

  // IntroScene calls this after its own fade-out completes
  const handleIntroTransition = useCallback(() => {
    // Render MainRoom underneath, then swap
    setMainVisible(true);
    setTimeout(() => setPhase("main"), 50);
  }, []);

  return (
    <div
      className="fixed inset-0"
      style={{ background: "oklch(0.11 0.055 300)", fontFamily: "'Lora', Georgia, serif" }}
    >
      {/* Main room — rendered underneath during transition, fades in */}
      {mainVisible && (
        <div
          className="absolute inset-0"
          style={{
            animation: phase === "main" ? "fade-in-up 0.9s cubic-bezier(0.23, 1, 0.32, 1) both" : "none",
            opacity: phase === "main" ? 1 : 0,
          }}
        >
          <MainRoom />
        </div>
      )}

      {/* Intro scene — sits on top, handles its own exit */}
      {phase === "intro" && (
        <div className="absolute inset-0">
          <IntroScene onTransition={handleIntroTransition} />
        </div>
      )}
    </div>
  );
}
