"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  GraduationCap,
  LogOut,
  MoreVertical,
  User,
  FolderCode,
} from "lucide-react";
import { User as UserType } from "@/features/auth/types/user";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";

const NAV_ITEMS = [
  { title: "Diplomas", href: "/", icon: GraduationCap },
  { title: "Account Settings", href: "/account", icon: User },
];

type AppSidebarProps = {
  user?: UserType;
};

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="gap-2 px-10 pt-10">
        <Image
          src="/Logo/logo.svg"
          alt="Elevate"
          width={192}
          height={40}
          priority
        />
        <p className="font-mono text-lg font-medium text-blue-600">
          <FolderCode className="mr-2 inline-block size-5" />
          Exam App
        </p>
      </SidebarHeader>

      <SidebarContent className="mt-16 px-10">
        <SidebarMenu className="gap-3">
          {NAV_ITEMS.map(({ title, href, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                isActive={isActive(href)}
                render={<Link href={href} />}
                className="h-12 rounded-none border border-transparent font-mono text-slate-600
      data-[active=true]:border-blue-600 data-[active=true]:bg-blue-100
      data-[active=true]:font-normal data-[active=true]:text-blue-600"
              >
                <Icon className="size-5" />
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-10">
        <div className="flex items-center gap-3">
          <Avatar className="size-14 rounded-none border border-blue-600">
            <AvatarImage
              src={user?.profilePhoto ?? undefined}
              alt={user?.firstName ?? ""}
            />
            <AvatarFallback className="rounded-none">
              {user?.firstName?.[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 font-mono">
            <p className="truncate text-blue-600">
              {user?.firstName ?? "Firstname"}
            </p>
            <p className="truncate text-xs text-slate-500">
              {user?.email ?? "user-email@example.com"}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="User menu"
              className="p-1 text-slate-500"
            >
              <MoreVertical className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end">
              <DropdownMenuItem
                onClick={() => signOut({ callbackUrl: "/login" })}
              >
                <LogOut className="mr-2 size-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
