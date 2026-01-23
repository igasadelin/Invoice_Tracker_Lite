"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="
        rounded-md
        border border-slate-300
        px-3 py-1.5
        text-sm
        text-slate-700
        hover:bg-slate-100
        transition
      "
      type="button"
    >
      Logout
    </button>
  );
}
