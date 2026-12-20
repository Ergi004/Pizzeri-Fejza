"use client";

import { useEffect, useState } from "react";
import { isOpenAt } from "@/lib/openingHours";
import { useOpeningHours } from "@/components/OpeningHours/OpeningHoursProvider";

type OpenStatusProps = {
  openLabel: string;
  closedLabel: string;
};

export const OpenStatus = ({ openLabel, closedLabel }: OpenStatusProps) => {
  const hours = useOpeningHours();
  // Pages are prerendered, so the time is only known in the browser. The hours
  // are the pizzeria's, wherever the visitor is.
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpen(isOpenAt(hours, new Date()));
    update();
    const timer = window.setInterval(update, 30_000);

    return () => window.clearInterval(timer);
  }, [hours]);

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
