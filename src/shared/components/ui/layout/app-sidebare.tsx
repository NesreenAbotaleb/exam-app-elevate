"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  GraduationCap,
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
  UserMenu
} from "./user-menu";
import { cn } from "@/shared/lib/utils/tailwind-cn";

const NAV_ITEMS = [
  { title: "Diplomas", href: "/diplomas", icon: GraduationCap },
  { title: "Account Settings", href: "/account", icon: User },
];

type AppSidebarProps = {
  user?: UserType;
};

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Sidebar className="border-r-0 **:data-[sidebar=sidebar]:bg-blue-50">
      <SidebarHeader className="gap-2 px-10 pt-10">
        <Image
          src="/Logo/logo.svg"
          alt="Elevate"
          width={192}
          height={40}
          style={{ width: "192px", height: "auto" }}
        />
        <p className="font-mono text-[20px] font-semibold  text-blue-600">
          <FolderCode className="mr-2 inline-block size-7.5" />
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
                className="h-12 rounded-none border border-transparent font-mono text-gray-500 text-[16px] font-regular
      data-[active=true]:border-blue-600 data-[active=true]:bg-blue-100
      data-[active=true]:font-normal data-[active=true]:text-blue-600 p-4"
              >
                <Icon className="size-6" />
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-10">
        <div className="flex items-center gap-3">
          <Avatar
            className={cn(
              "size-14",
              user?.profilePhoto
                ? "rounded-none border border-blue-600"
                : "rounded-full bg-blue-100 text-blue-600",
            )}
          >
            <AvatarImage
              src={user?.profilePhoto ?? undefined}
              alt={user?.firstName ?? ""}
              className={user?.profilePhoto ? "rounded-none" : "rounded-full"}
            />

            <AvatarFallback
              className={cn(
                "font-mono text-lg font-semibold",
                user?.profilePhoto
                  ? "rounded-none border border-blue-600"
                  : "rounded-full border border-blue-600 bg-blue-100 text-blue-600",
              )}
            >
              {user?.firstName?.[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 font-mono">
            <p className="truncate text-blue-600 font-medium text-[16px]">
              {user?.firstName ?? "Firstname"}
            </p>
            <p className="truncate text-xs text-gray-400 font-regular text-[14px]">
              {user?.email ?? "user-email@example.com"}
            </p>
          </div>

        <UserMenu isAdmin={user?.role === "ADMIN"} />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
