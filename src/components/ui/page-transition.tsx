"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

interface TransitionMeta {
  title?: string;
}

interface PageTransitionContextValue {
  navigate: (href: string, meta?: TransitionMeta) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

type CurtainPhase = "idle" | "covering" | "revealing";

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<CurtainPhase>("idle");
  const [meta, setMeta] = useState<TransitionMeta>({});
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const navigate = useCallback(
    (href: string, nextMeta: TransitionMeta = {}) => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        router.push(href);
        return;
      }

      clearTimers();
      setMeta(nextMeta);
      setPhase("covering");

      const pushTimer = window.setTimeout(() => {
        router.push(href);

        const [targetPath, hash] = href.split("#");
        if (hash && (!targetPath || targetPath === pathname)) {
          window.setTimeout(() => {
            const target = document.getElementById(hash);
            if (target) {
              target.scrollIntoView({ behavior: "auto" });
            }
          }, 40);
        }

        const revealTimer = window.setTimeout(() => {
          setPhase("revealing");

          const idleTimer = window.setTimeout(() => {
            setPhase("idle");
            setMeta({});
          }, 560);
          timersRef.current.push(idleTimer);
        }, 180);
        timersRef.current.push(revealTimer);
      }, 420);

      timersRef.current.push(pushTimer);
    },
    [router, pathname]
  );

  const isActive = phase !== "idle";

  return (
    <PageTransitionContext.Provider
      value={{ navigate, isTransitioning: isActive }}
    >
      {children}

      {/* 3-Panel Brutalist Curtain Overlay echoing the 3 vertical spaces of the logo */}
      <div
        aria-hidden={!isActive}
        className={`fixed inset-0 z-[100] grid grid-cols-3 pointer-events-none ${
          isActive ? "visible" : "invisible"
        }`}
      >
        {[0, 1, 2].map((col) => {
          const delayMs = col * 55;
          const translateClass =
            phase === "idle"
              ? "translate-y-full"
              : phase === "covering"
              ? "translate-y-0"
              : "-translate-y-full";

          return (
            <div
              key={col}
              style={{ transitionDelay: `${delayMs}ms` }}
              className={`h-full w-full bg-light-primary transition-transform duration-[420ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${translateClass} ${
                col < 2 ? "border-r border-dark-outline-variant/35" : ""
              }`}
            />
          );
        })}

        {/* Clean destination title flash during curtain wipe (no numbers) */}
        <div
          className={`fixed inset-0 flex items-center justify-center px-gutter-lg text-center transition-opacity duration-200 ${
            phase === "covering" ? "opacity-100 delay-150" : "opacity-0"
          }`}
        >
          {meta.title && (
            <span className="font-headline text-display-md-mobile lg:text-display-lg text-light-on-primary-container tracking-tight">
              {meta.title}
            </span>
          )}
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}
