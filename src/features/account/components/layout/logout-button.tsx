// components/logout-button.tsx
"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/shared/components/ui/button";

export default function LogoutButton() {
  return (
    <Button
      variant="ghost"
      className="w-full justify-start gap-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-600 h-11 text-base"
      onClick={() => signOut({ callbackUrl: "/login" })}
    >
      <LogOut className="size-4" /> Logout
    </Button>
  );
}