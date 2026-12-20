import { AdminRegisterForm } from "@/components/Admin/AdminRegisterForm";
import { readAdminLocale } from "@/server/game/adminLocale";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Register | Pizzeria Fejza",
  robots: {
    index: false,
    follow: false,
  },
};

const AdminRegisterPage = async () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff7ed] px-4 py-10 text-[#211713]">
      <AdminRegisterForm initialLocale={await readAdminLocale()} />
    </main>
  );
};

export default AdminRegisterPage;
