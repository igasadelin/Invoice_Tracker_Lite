export const runtime = "nodejs";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect("/login");

  return (
    <div className="min-h-screen bg-slate-100">
      <AppHeader />

      <main className="p-6">
        <div className="max-w-4xl bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-slate-600">
            Welcome back,{" "}
            <span className="font-medium">{session.user.email}</span>
          </p>
        </div>
      </main>
    </div>
  );
}
