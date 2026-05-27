import { create } from "zustand";

interface AppState {
  isLoaded: boolean;
  setIsLoaded: (v: boolean) => void;
  isDark: boolean;
  toggleTheme: () => void;
  scrollProgress: number;
  setScrollProgress: (v: number) => void;
}

export const useStore = create<AppState>((set) => ({
  isLoaded: false,
  setIsLoaded: (v) => set({ isLoaded: v }),
  isDark: false,
  toggleTheme: () =>
    set((s) => {
      const next = !s.isDark;
      document.documentElement.classList.toggle("dark", next);
      return { isDark: next };
    }),
  scrollProgress: 0,
  setScrollProgress: (v) => set({ scrollProgress: v }),
}));
