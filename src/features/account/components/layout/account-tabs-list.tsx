// components/account-tabs-list.tsx
import { Lock, UserCircle } from "lucide-react";
import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import LogoutButton from "./logout-button";

export default function AccountTabsList() {
  return (
    <div className="flex min-h-125 w-full flex-col justify-between bg-white p-4 md:w-64">
      <TabsList className="flex h-auto w-full flex-col items-stretch gap-1 bg-transparent p-0">
        <TabsTrigger
          value="profile"
          className="justify-start gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600"
        >
          <UserCircle className="size-4" /> Profile
        </TabsTrigger>
        <TabsTrigger
          value="password"
          className="justify-start gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600"
        >
          <Lock className="size-4" /> Change Password
        </TabsTrigger>
      </TabsList>

      <LogoutButton />
    </div>
  );
}