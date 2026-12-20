"use client";

import { useEffect, useState } from "react";

type OpenStatusProps = {
  openLabel: string;
  closedLabel: string;
};

// Monday to Saturday, 08:00 - 20:00 at the pizzeria, wherever the visitor is.
const isOpenNow = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Tirane",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const read = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const hour = Number(read("hour"));

  return read("weekday") !== "Sun" && hour >= 8 && hour < 20;
};

export const OpenStatus = ({ openLabel, closedLabel }: OpenStatusProps) => {
  // Pages are prerendered, so the time is only known in the browser.
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpen(isOpenNow());
    update();
    const timer = window.setInterval(update, 30_000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <p
      className={`inline-flex min-h-10 items-center gap-3 rounded-full bg-[#f6dfc3] px-5 font-bold text-[#3d2c24] transition-opacity duration-300 ${
        isOpen === null ? "opacity-0" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full ${isOpen ? "bg-[#5c9a45]" : "bg-[#d97706]"}`}
      />
      {isOpen ? openLabel : closedLabel}
    </p>
  );
};
