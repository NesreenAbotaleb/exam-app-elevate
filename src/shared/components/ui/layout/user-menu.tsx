import Link from "next/link";
import { signOut } from "next-auth/react";
import { LogOut, MoreVertical, Settings, User } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";

const itemClass =
  "group h-16 cursor-pointer gap-4 rounded-none px-6 font-mono text-lg text-gray-400 " +
  "hover:bg-blue-100 hover:text-blue-600 focus:bg-blue-100 focus:text-blue-600 " +
  "data-[highlighted]:bg-blue-100 data-[highlighted]:text-blue-600";

const iconClass =
  "size-7 text-gray-400 group-hover:text-blue-600 group-focus:text-blue-600 " +
  "group-data-[highlighted]:text-blue-600";

export function UserMenu({ isAdmin }: { isAdmin: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="User menu" className="p-1 text-slate-500">
        <MoreVertical className="size-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent side="top" align="end" className="w-72 rounded-none p-0">
        <DropdownMenuItem className={itemClass} render={<Link href="/account" />}>
          <User className={iconClass} />
          Account
        </DropdownMenuItem>

        {isAdmin && (
          <>
            <DropdownMenuSeparator className="my-0" />
            <DropdownMenuItem className={itemClass} render={<Link href="/dashboard" />}>
              <Settings className={iconClass} />
              Dashboard
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuSeparator className="my-0" />
        <DropdownMenuItem
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="h-16 cursor-pointer gap-4 rounded-none px-6 font-mono text-lg text-red-600 hover:bg-red-50 hover:text-red-600 focus:bg-red-50 focus:text-red-600 data-highlighted:bg-red-50 data-highlighted:text-red-600"
        >
          <LogOut className="size-7 text-red-500 hover:text-red-600" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}