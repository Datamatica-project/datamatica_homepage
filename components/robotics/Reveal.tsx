"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const SeenContext = createContext(false);

// 카드 묶음이 화면에 들어오면 RevealItem이 차례로 떠오른다.
export function Reveal({
  as: Tag = "ul",
  className,
  style,
  children,
}: {
  as?: "ul" | "div";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true);
        // 높이 0 = 탭이 바뀌어 숨겨짐. 다시 열었을 때 또 재생되도록 되돌린다.
        else if (entry.boundingClientRect.height === 0) setSeen(false);
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SeenContext.Provider value={seen}>
      <Tag
        ref={(el: HTMLElement | null) => {
          ref.current = el;
        }}
        className={className}
        style={style}
      >
        {children}
      </Tag>
    </SeenContext.Provider>
  );
}

export function RevealItem({
  as: Tag = "li",
  index,
  className = "",
  children,
}: {
  as?: "li" | "div";
  index: number; // 등장 순서
  className?: string;
  children: React.ReactNode;
}) {
  const seen = useContext(SeenContext);
  return (
    <Tag
      data-seen={seen}
      className={`group/item transition-[opacity,translate] duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-[18px] opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {children}
    </Tag>
  );
}

const COUNT_MS = 900;

// 0부터 to까지 올라가는 숫자. 서버 HTML에는 최종 값이 들어간다.
export function CountUp({ to, delay = 0 }: { to: number; delay?: number }) {
  const seen = useContext(SeenContext);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      setValue(Math.round(to * (1 - (1 - t) ** 3))); // 끝에서 천천히 멈춤
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, delay]);

  return (
    // 최종 자릿수만큼 폭을 잡아 두어 숫자가 올라가는 동안 단위가 밀리지 않게 한다
    <span
      className="inline-block tabular-nums"
      style={{ minWidth: `${String(to).length}ch` }}
    >
      {value}
    </span>
  );
}
