import { GameAdminPanel } from "@/components/Admin/GameAdminPanel";
import { requireAdminSession } from "@/server/game/adminAuth";
import { readAdminLocale } from "@/server/game/adminLocale";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Game Admin | Pizzeria Fejza",
  robots: {
    index: false,
    follow: false,
  },
};

const AdminGamePage = async () => {
  if (!(await requireAdminSession())) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#fff7ed] px-4 py-8 text-[#211713] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <GameAdminPanel initialLocale={await readAdminLocale()} />
      </div>
    </main>
  );
};

export default AdminGamePage;
