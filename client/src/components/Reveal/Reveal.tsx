"use client";

import { ReactNode, useEffect, useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  // Staggers items that enter together.
  delayMs?: number;
  variant?: "up" | "wipe";
};

// Content is rendered visible and only hidden once this runs and it is still
// below the screen, so nothing is lost without JavaScript.
export const Reveal = ({
  children,
  className,
  delayMs = 0,
  variant = "up",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element || element.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    element.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      // The huge top margin also counts content that was jumped past.
      { rootMargin: "1000000px 0px -12% 0px" }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-${variant} ${className ?? ""}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};
