"use client";

import Image from "next/image";
import { PointerEvent, useEffect, useRef, useState } from "react";

type HeroPizzaProps = {
  alt: string;
  hint: string;
};

// Degrees per second.
const idleSpeed = 7;
const maxSpeed = 900;
// How quickly a flick settles back to the idle speed.
const friction = 1.1;

// Depth is how far each ingredient follows the mouse, in pixels.
const toppings = [
  { name: "basil", position: "left-[2%] top-[10%] w-[17%]", depth: 34, out: [-1, -0.8] },
  { name: "tomato", position: "right-[4%] top-[3%] w-[15%]", depth: -22, out: [0.9, -1] },
  { name: "mushroom", position: "bottom-[12%] left-[-2%] w-[15%]", depth: -28, out: [-1, 0.8] },
  { name: "cheese", position: "bottom-[5%] right-[6%] w-[16%]", depth: 24, out: [0.9, 1] },
];

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

export const HeroPizza = ({ alt, hint }: HeroPizzaProps) => {
  const [hasSpun, setHasSpun] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pizzaRef = useRef<HTMLDivElement>(null);
  const toppingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spin = useRef({ angle: 0, speed: idleSpeed });
  const drag = useRef<{ id: number; angle: number; time: number } | null>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const state = spin.current;
      const restSpeed = reducedMotion.matches ? 0 : idleSpeed;

      if (reducedMotion.matches && !drag.current) {
        state.speed = 0;
      }

      if (!drag.current) {
        state.speed = restSpeed + (state.speed - restSpeed) * Math.exp(-friction * dt);
        state.angle += state.speed * dt;
      } else if (now - drag.current.time > 80) {
        // Held still: letting go now should not throw the pizza.
        state.speed = 0;
      }

      if (pizzaRef.current) {
        pizzaRef.current.style.transform = `rotate(${state.angle}deg)`;
      }

      const follow = 1 - Math.exp(-6 * dt);
      current.x += (target.x - current.x) * follow;
      current.y += (target.y - current.y) * follow;
      // A fast spin pushes the ingredients outwards.
      const push = reducedMotion.matches
        ? 0
        : Math.min(Math.abs(state.speed) / maxSpeed, 1) * 46;

      toppings.forEach(({ depth, out }, index) => {
        const element = toppingRefs.current[index];

        if (element) {
          element.style.transform = `translate3d(${current.x * depth + out[0] * push}px, ${current.y * depth + out[1] * push}px, 0)`;
        }
      });

      frame = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    // Nothing runs while the hero is off screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) {
        last = performance.now();
        frame = window.requestAnimationFrame(draw);
      } else if (!entry.isIntersecting) {
        stop();
      }
    });
    observer.observe(root);

    const onMouseMove = (event: MouseEvent) => {
      if (reducedMotion.matches || !finePointer.matches) {
        return;
      }

      target.x = event.clientX / window.innerWidth - 0.5;
      target.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const pointerAngle = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();

    return (
      (Math.atan2(
        event.clientY - (box.top + box.height / 2),
        event.clientX - (box.left + box.width / 2)
      ) *
        180) /
      Math.PI
    );
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current || event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      angle: pointerAngle(event),
      time: performance.now(),
    };
    spin.current.speed = 0;
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const active = drag.current;

    if (!active || active.id !== event.pointerId) {
      return;
    }

    const angle = pointerAngle(event);
    const now = performance.now();
    // Shortest way round, so crossing 180 degrees does not jump.
    const delta = ((angle - active.angle + 540) % 360) - 180;
    const elapsed = Math.max(now - active.time, 8) / 1000;

    spin.current.angle += delta;
    setHasSpun(true);
    spin.current.speed = clamp(
      spin.current.speed * 0.6 + (delta / elapsed) * 0.4,
      maxSpeed
    );
    drag.current = { id: active.id, angle, time: now };
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) {
      drag.current = null;
    }
  };

  return (
    <div ref={rootRef} className="relative aspect-square w-full select-none">
      <div
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="absolute inset-[7%] cursor-grab touch-none rounded-full shadow-[0_40px_90px_-20px_rgba(0,0,0,0.75)] active:cursor-grabbing"
      >
        <div ref={pizzaRef} data-testid="hero-pizza" className="h-full w-full will-change-transform">
          <Image
            src="/images/pizza-cutout-fejza.webp"
            alt={alt}
            width={900}
            height={900}
            priority
            draggable={false}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="h-full w-full"
          />
        </div>
      </div>

      {toppings.map(({ name, position }, index) => (
        <div
          key={name}
          ref={(element) => {
            toppingRefs.current[index] = element;
          }}
          className={`pointer-events-none absolute ${position}`}
        >
          <Image
            src={`/images/game/ingredient-${name}.png`}
            alt=""
            width={192}
            height={192}
            className="hero-float h-auto w-full drop-shadow-[0_14px_14px_rgba(0,0,0,0.45)]"
            style={{ animationDelay: `${index * -1.3}s` }}
          />
        </div>
      ))}

      <p className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#211713]/85 px-4 py-2 text-sm font-semibold text-[#fff7ed] transition-opacity duration-200 ${
          hasSpun ? "opacity-0" : ""
        }`}>
        {hint}
      </p>
    </div>
  );
};
