import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import LogoutButton from "@/components/LogoutButton";

export default async function AppHeader() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;

  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 border-b border-slate-200">
      <div className="text-lg font-semibold text-slate-900">
        Invoice Tracker Lite
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600">{session.user.email}</span>
        <LogoutButton />
      </div>
    </header>
  );
}
