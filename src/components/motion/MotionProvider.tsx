import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ScrollTrigger } from "@/animations/gsap";
import { isFinePointerDevice } from "@/animations/motionConfig";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type CursorState = "default" | "view" | "explore" | "click" | "drag";

export interface MotionContextValue {
  readonly reducedMotion: boolean;
  readonly finePointer: boolean;
  readonly tabActive: boolean;
  readonly cursorState: CursorState;
  readonly cursorLabel: string;
  readonly setCursor: (state: CursorState, label?: string) => void;
  readonly resetCursor: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
  finePointer: false,
  tabActive: true,
  cursorState: "default",
  cursorLabel: "",
  setCursor: () => {},
  resetCursor: () => {},
});

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}

export interface MotionProviderProps {
  readonly children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  const reducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState<boolean>(() => isFinePointerDevice());
  const [tabActive, setTabActive] = useState<boolean>(() =>
    typeof document === "undefined" ? true : !document.hidden
  );
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [cursorLabel, setCursorLabel] = useState<string>("");

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onPointerChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    query.addEventListener("change", onPointerChange);

    const onVisibilityChange = () => {
      const visible = !document.hidden;
      setTabActive(visible);
      if (visible) {
        ScrollTrigger.refresh();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      query.removeEventListener("change", onPointerChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const setCursor = useCallback((state: CursorState, label = "") => {
    setCursorState(state);
    setCursorLabel(label);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState("default");
    setCursorLabel("");
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({
      reducedMotion,
      finePointer,
      tabActive,
      cursorState,
      cursorLabel,
      setCursor,
      resetCursor,
    }),
    [reducedMotion, finePointer, tabActive, cursorState, cursorLabel, setCursor, resetCursor]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
