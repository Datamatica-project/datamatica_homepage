"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

interface ThemeContextValue {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  toggleTheme: () => {},
});

const STORAGE_KEY = "theme";
// 같은 탭에서 테마를 바꿨을 때 구독자에게 알리는 이벤트 (storage 이벤트는 다른 탭에서만 온다)
const THEME_CHANGE_EVENT = "themechange";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

// 저장된 값이 "dark"일 때만 다크모드, 기본값은 라이트
const getSnapshot = () => localStorage.getItem(STORAGE_KEY) === "dark";
// 서버 렌더와 첫 하이드레이션은 라이트로 맞춘다 (기존 동작과 같음)
const getServerSnapshot = () => false;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // html 요소의 dark 클래스를 테마 값에 맞춘다 (외부 DOM 동기화라 effect가 맞는 자리)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    localStorage.setItem(STORAGE_KEY, isDark ? "light" : "dark");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
