// ============================================================
// MIDNIGHT VELVET LETTERS — Daily Unlock Hook
//
// Logic:
//   - Day 1 (first visit): envelope #1 is available to PLAY for.
//   - Each subsequent calendar day, one more envelope becomes
//     "playable" — but it only truly unlocks after the mini-game
//     is beaten that day.
//   - unlockedCount = envelopes whose game has been beaten
//   - playableCount = min(daysElapsed + 1, 30)  ← can attempt game
//   - State persisted in localStorage.
// ============================================================

import { useState, useEffect, useCallback } from "react";

const KEY_FIRST_VISIT  = "lvl_first_visit";
const KEY_OPENED       = "lvl_opened_ids";
const KEY_UNLOCKED     = "lvl_unlocked_ids";   // beaten game → letter accessible
const TOTAL            = 30;

export interface DailyUnlockState {
  playableCount: number;       // how many envelopes can currently be attempted
  unlockedIds: Set<number>;    // IDs whose game has been beaten (letter accessible)
  openedIds: Set<number>;      // IDs whose letter has been read
  msUntilNextPlayable: number; // ms until next envelope becomes playable
  markUnlocked: (id: number) => void;
  markOpened:   (id: number) => void;
}

function localMidnight(date: Date): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function loadSet(key: string): Set<number> {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return new Set<number>(JSON.parse(raw) as number[]);
  } catch { /* ignore */ }
  return new Set<number>();
}

function saveSet(key: string, s: Set<number>) {
  const arr: number[] = [];
  s.forEach((v) => arr.push(v));
  localStorage.setItem(key, JSON.stringify(arr));
}

export function useDailyUnlock(): DailyUnlockState {
  const [firstVisitMs] = useState<number>(() => {
    const stored = localStorage.getItem(KEY_FIRST_VISIT);
    if (stored) return parseInt(stored, 10);
    const now = localMidnight(new Date());
    localStorage.setItem(KEY_FIRST_VISIT, String(now));
    return now;
  });

  const computePlayable = useCallback((): number => {
    const todayMidnight = localMidnight(new Date());
    const days = Math.floor((todayMidnight - firstVisitMs) / 86_400_000);
    return Math.min(days + 1, TOTAL);
  }, [firstVisitMs]);

  const computeMsUntilNext = useCallback((playable: number): number => {
    if (playable >= TOTAL) return 0;
    return Math.max(0, localMidnight(new Date()) + 86_400_000 - Date.now());
  }, []);

  const [playableCount, setPlayableCount]           = useState<number>(computePlayable);
  const [msUntilNextPlayable, setMsUntilNext]        = useState<number>(() => computeMsUntilNext(computePlayable()));
  const [unlockedIds, setUnlockedIds]                = useState<Set<number>>(() => loadSet(KEY_UNLOCKED));
  const [openedIds,   setOpenedIds]                  = useState<Set<number>>(() => loadSet(KEY_OPENED));

  const markUnlocked = useCallback((id: number) => {
    setUnlockedIds((prev) => {
      const next = new Set(prev); next.add(id);
      saveSet(KEY_UNLOCKED, next);
      return next;
    });
  }, []);

  const markOpened = useCallback((id: number) => {
    setOpenedIds((prev) => {
      const next = new Set(prev); next.add(id);
      saveSet(KEY_OPENED, next);
      return next;
    });
  }, []);

  useEffect(() => {
    const tick = () => {
      const p = computePlayable();
      setPlayableCount(p);
      setMsUntilNext(computeMsUntilNext(p));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [computePlayable, computeMsUntilNext]);

  return { playableCount, unlockedIds, openedIds, msUntilNextPlayable, markUnlocked, markOpened };
}

export function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((n) => String(n).padStart(2, "0")).join(":");
}
