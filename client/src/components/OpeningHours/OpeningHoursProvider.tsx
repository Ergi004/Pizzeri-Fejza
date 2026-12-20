"use client";

import { createContext, useContext, type ReactNode } from "react";
import {
  defaultOpeningHours,
  formatOpeningHours,
  type OpeningHours,
} from "@/lib/openingHours";
import type { Locale } from "@/lib/i18n";

const OpeningHoursContext = createContext<OpeningHours>(defaultOpeningHours);

// The root layout reads the hours (managed in the admin panel) on the server
// and hands them to every client component through this context.
export const OpeningHoursProvider = ({
  hours,
  children,
}: {
  hours: OpeningHours;
  children: ReactNode;
}) => (
  <OpeningHoursContext.Provider value={hours}>
    {children}
  </OpeningHoursContext.Provider>
);

export const useOpeningHours = () => useContext(OpeningHoursContext);

export const OpeningHoursText = ({ locale }: { locale: Locale }) => (
  <>{formatOpeningHours(useOpeningHours(), locale)}</>
);
