"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const maxInitialMs = 4000;
const maxNavigationMs = 8000;
// Pages that open faster than this do not need a loader.
const navigationDelayMs = 120;
const minNavigationMs = 400;
const sliceAngles = [0, 60, 120, 180, 240, 300];

const isPageChange = (event: MouseEvent) => {
  const link = (event.target as Element | null)?.closest?.("a");

  if (
    !link ||
    !link.href ||
    link.target === "_blank" ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  const url = new URL(link.href);
  return (
    url.origin === window.location.origin &&
    url.pathname !== window.location.pathname
  );
};

// Has no text on purpose: it shows before the page language matters.
export const PageLoader = () => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isInitial, setIsInitial] = useState(true);
  const shownAt = useRef(0);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  // First load and refresh: wait for styles, scripts and images.
  useEffect(() => {
    const finish = () => {
      setIsVisible(false);
      setIsInitial(false);
    };

    if (document.readyState === "complete") {
      finish();
      return;
    }

    const timeout = window.setTimeout(finish, maxInitialMs);
    window.addEventListener("load", finish);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!isPageChange(event)) {
        return;
      }

      clearTimers();
      timers.current = [
        window.setTimeout(() => {
          shownAt.current = performance.now();
          setIsVisible(true);
        }, navigationDelayMs),
        window.setTimeout(() => setIsVisible(false), maxNavigationMs),
      ];
    };

    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  // The new page has arrived.
  useEffect(() => {
    clearTimers();

    if (shownAt.current === 0) {
      return;
    }

    const shownFor = performance.now() - shownAt.current;
    shownAt.current = 0;
    timers.current = [
      window.setTimeout(
        () => setIsVisible(false),
        Math.max(0, minNavigationMs - shownFor)
      ),
    ];
  }, [pathname]);

  return (
    <div
      data-testid="page-loader"
      aria-hidden="true"
      className={`pizza-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#211713] ${
        isVisible ? "" : "pizza-loader-hidden"
      } ${isInitial ? "pizza-loader-initial" : ""}`}
    >
      <svg viewBox="-60 -60 120 120" className="h-36 w-36">
        <circle r="54" fill="none" stroke="#fff7ed" strokeOpacity="0.14" strokeWidth="3" />
        {sliceAngles.map((angle, index) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <g
              className="pizza-loader-slice"
              style={{ animationDelay: `${index * 140}ms` }}
            >
              <path d="M0 -3 L-25 -46.3 A52 52 0 0 1 25 -46.3 Z" fill="#d97706" />
              <path d="M0 -5 L-21 -41.4 A46 46 0 0 1 21 -41.4 Z" fill="#f6c453" />
              <circle cx="-6" cy="-34" r="5.5" fill="#b91c1c" />
              <circle cx="7" cy="-24" r="4" fill="#b91c1c" />
              <ellipse
                cx="9"
                cy="-37"
                rx="4"
                ry="2"
                fill="#4d8b3a"
                transform="rotate(-30 9 -37)"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
};
