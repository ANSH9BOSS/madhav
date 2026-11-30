import { createContext, useContext } from "react";

const INTRO_SESSION_KEY = "mc_cinematic_intro_seen_v1";

let memoryIntroSeen = false;

export function hasIntroPlayedInSession(): boolean {
  if (memoryIntroSeen) return true;
  if (typeof window === "undefined") return true;

  try {
    const stored = window.sessionStorage.getItem(INTRO_SESSION_KEY);
    if (stored === "1") {
      memoryIntroSeen = true;
      return true;
    }
  } catch {
    // Fallback to in-memory tracking if sessionStorage is unavailable.
  }

  return false;
}

export function markIntroPlayedInSession(): void {
  memoryIntroSeen = true;
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Ignore storage quota or sandbox errors cleanly.
  }
}

export interface IntroState {
  /** True once the intro curtain begins lifting (or immediately if already seen). */
  readonly introRevealing: boolean;
  /** True once the intro curtain has fully finished and unmounted. */
  readonly introComplete: boolean;
}

export const IntroContext = createContext<IntroState>({
  introRevealing: true,
  introComplete: true,
});

export function useIntroState(): IntroState {
  return useContext(IntroContext);
}
