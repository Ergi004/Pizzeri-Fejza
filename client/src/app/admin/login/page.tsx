import { AdminLoginForm } from "@/components/Admin/AdminLoginForm";
import { readAdminLocale } from "@/server/game/adminLocale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | Pizzeria Fejza",
  robots: {
    index: false,
    follow: false,
  },
};

const AdminLoginPage = async () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff7ed] px-4 py-10 text-[#211713]">
      <AdminLoginForm initialLocale={await readAdminLocale()} />
    </main>
  );
};

export default AdminLoginPage;
