import { NotFoundContent } from "@/components/NotFoundContent/NotFoundContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 | Pizzeria Fejza",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundContent />;
}
