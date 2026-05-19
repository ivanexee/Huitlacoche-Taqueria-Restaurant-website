// ============================================================
// MIDNIGHT VELVET LETTERS — Letter Modal
// Envelope opens, letter rises, typewriter text reveal
// Design: Dark Romantic Stationery
// ============================================================

import React, { useEffect, useState, useRef } from "react";
import { Letter } from "@/lib/letters";

interface LetterModalProps {
  letter: Letter | null;
  onClose: () => void;
}

export function LetterModal({ letter, onClose }: LetterModalProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "reading">("closed");
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const typewriterRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fullText = letter ? `${letter.salutation}\n\n${letter.body}\n\n${letter.closing}` : "";

  // Reset and start animation when letter changes
  useEffect(() => {
    if (!letter) {
      setPhase("closed");
      setDisplayedText("");
      return;
    }
    setPhase("opening");
    setDisplayedText("");

    const t1 = setTimeout(() => setPhase("reading"), 900);
    return () => clearTimeout(t1);
  }, [letter]);

  // Typewriter effect
  useEffect(() => {
    if (phase !== "reading" || !fullText) return;

    let i = 0;
    setDisplayedText("");

    typewriterRef.current = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        if (typewriterRef.current) clearInterval(typewriterRef.current);
      }
    }, 18);

    return () => {
      if (typewriterRef.current) clearInterval(typewriterRef.current);
    };
  }, [phase, fullText]);

  // Cursor blink
  useEffect(() => {
    const t = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(t);
  }, []);

  const handleClose = () => {
    if (typewriterRef.current) clearInterval(typewriterRef.current);
    onClose();
  };

  // Skip typewriter
  const handleSkip = () => {
    if (typewriterRef.current) clearInterval(typewriterRef.current);
    setDisplayedText(fullText);
  };

  if (!letter) return null;

  const isTyping = displayedText.length < fullText.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "oklch(0.08 0.04 300 / 0.92)",
        backdropFilter: "blur(8px)",
        animation: "fade-in-up 0.4s cubic-bezier(0.23, 1, 0.32, 1) both",
      }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className="relative w-full max-w-2xl"
        style={{ perspective: "1000px" }}
      >
        {/* Envelope shell (visible during opening) */}
        {phase === "opening" && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 2 }}
          >
            <EnvelopeOpenAnimation color={letter.envelopeColor} sealColor={letter.sealColor} />
          </div>
        )}

        {/* Letter paper */}
        <div
          style={{
            opacity: phase === "reading" ? 1 : 0,
            transform: phase === "reading" ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1), transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
            position: "relative",
            zIndex: 3,
          }}
        >
          {/* Paper */}
          <div
            className="relative rounded-lg overflow-hidden"
            style={{
              background: `url(https://d2xsxph8kpxj0f.cloudfront.net/310419663030255758/cTaR8KKtfZ3bWXfMKU6tze/letter-paper-bg-GWmEtC3BnBcn2A4JjvpSj8.webp) center/cover no-repeat`,
              backgroundColor: "oklch(0.96 0.02 85)",
              border: `2px solid ${letter.sealColor}`,
              boxShadow: `0 0 40px ${letter.sealColor}44, 0 20px 60px oklch(0.08 0.04 300 / 0.8)`,
              maxHeight: "85vh",
              overflowY: "auto",
            }}
          >
            {/* Gold top border */}
            <div
              style={{
                height: 4,
                background: `linear-gradient(90deg, transparent, ${letter.sealColor}, transparent)`,
              }}
            />

            {/* Letter content */}
            <div className="p-8 md:p-12">
              {/* Title */}
              <div className="text-center mb-6">
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
                    color: "oklch(0.25 0.06 300)",
                    fontStyle: "italic",
                    fontWeight: 600,
                  }}
                >
                  {letter.title}
                </h2>
                <div
                  style={{
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${letter.sealColor}88, transparent)`,
                    marginTop: "0.75rem",
                  }}
                />
              </div>

              {/* Typewriter text */}
              <div
                className="font-body"
                style={{
                  fontSize: "clamp(0.9rem, 2vw, 1.05rem)",
                  lineHeight: 1.85,
                  color: "oklch(0.22 0.04 300)",
                  whiteSpace: "pre-wrap",
                  minHeight: "200px",
                }}
                onClick={isTyping ? handleSkip : undefined}
              >
                {displayedText}
                {isTyping && (
                  <span
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "1.1em",
                      background: "oklch(0.45 0.18 300)",
                      verticalAlign: "text-bottom",
                      marginLeft: "1px",
                      opacity: showCursor ? 1 : 0,
                    }}
                  />
                )}
              </div>

              {/* Skip hint */}
              {isTyping && (
                <p
                  className="font-body text-center mt-4 cursor-pointer"
                  style={{ fontSize: "0.75rem", color: "oklch(0.55 0.08 300)", opacity: 0.7 }}
                  onClick={handleSkip}
                >
                  tap to read all at once
                </p>
              )}

              {/* Gold bottom border */}
              <div
                style={{
                  height: 1,
                  background: `linear-gradient(90deg, transparent, ${letter.sealColor}88, transparent)`,
                  marginTop: "2rem",
                  marginBottom: "1rem",
                }}
              />

              {/* Decorative seal */}
              <div className="flex justify-center">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: letter.sealColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    boxShadow: `0 0 15px ${letter.sealColor}66`,
                  }}
                >
                  ✦
                </div>
              </div>
            </div>

            {/* Gold bottom border */}
            <div
              style={{
                height: 4,
                background: `linear-gradient(90deg, transparent, ${letter.sealColor}, transparent)`,
              }}
            />
          </div>

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center font-display text-lg transition-all duration-200 hover:scale-110"
            style={{
              background: "oklch(0.45 0.18 300)",
              border: "2px solid #D4AF37",
              color: "#D4AF37",
              boxShadow: "0 0 15px oklch(0.45 0.18 300 / 50%)",
            }}
            aria-label="Close letter"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Envelope opening animation ──────────────────────────────
function EnvelopeOpenAnimation({ color, sealColor }: { color: string; sealColor: string }) {
  return (
    <div
      style={{
        width: 200,
        height: 150,
        position: "relative",
        animation: "fade-in-up 0.4s cubic-bezier(0.23, 1, 0.32, 1) both",
      }}
    >
      {/* Envelope body */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "75%",
          background: color,
          border: `2px solid ${sealColor}`,
          borderRadius: "0 0 8px 8px",
          boxShadow: `0 0 30px ${sealColor}44`,
        }}
      />

      {/* Flap opening */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "55%",
          background: color,
          border: `2px solid ${sealColor}`,
          borderRadius: "8px 8px 0 0",
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          transformOrigin: "top center",
          animation: "envelope-open 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.1s both",
          boxShadow: `0 -5px 20px ${sealColor}33`,
        }}
      />

      {/* Wax seal */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: sealColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1rem",
          color: color,
          boxShadow: `0 0 15px ${sealColor}88`,
          zIndex: 2,
        }}
      >
        ✦
      </div>

      {/* Letter peeking out */}
      <div
        style={{
          position: "absolute",
          bottom: "30%",
          left: "10%",
          right: "10%",
          height: "60%",
          background: "oklch(0.96 0.02 85)",
          border: "1px solid oklch(0.78 0.12 85 / 30%)",
          borderRadius: "4px",
          animation: "letter-rise 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.5s both",
          zIndex: 1,
        }}
      />
    </div>
  );
}
