import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type GlossMode = "parallel" | "en";

const KEY = "comp5434-gloss";

const GlossContext = createContext<{
  mode: GlossMode;
  setMode: (mode: GlossMode) => void;
} | null>(null);

export function GlossModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<GlossMode>("parallel");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "parallel") setModeState(saved);
  }, []);

  function setMode(next: GlossMode) {
    setModeState(next);
    localStorage.setItem(KEY, next);
  }

  return <GlossContext.Provider value={{ mode, setMode }}>{children}</GlossContext.Provider>;
}

export function useGlossMode() {
  const value = useContext(GlossContext);
  if (!value) throw new Error("useGlossMode must be used inside GlossModeProvider");
  return value;
}
